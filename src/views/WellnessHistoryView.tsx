import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Calendar,
  Moon,
  Activity,
  Heart,
  Smile,
  Meh,
  Frown,
  AlertCircle,
  Filter,
  ArrowUpRight,
  Sparkles,
  Info,
} from 'lucide-react';

export const WellnessHistoryView: React.FC = () => {
  const { moodHistory, setCurrentView } = useApp();
  const [filterMode, setFilterMode] = useState<'all' | 'distress'>('all');

  const filteredEntries = filterMode === 'distress'
    ? moodHistory.filter((e) => e.mood === 'sad' || e.mood === 'anxious' || e.mood === 'overwhelmed' || e.stressLevel >= 7)
    : moodHistory;

  // Numerical mapping for charting mood score
  const getMoodScore = (mood: string) => {
    switch (mood) {
      case 'happy': return 5;
      case 'calm': return 4;
      case 'okay': return 3;
      case 'sad': return 2;
      case 'anxious': return 2;
      case 'overwhelmed': return 1;
      default: return 3;
    }
  };

  const getMoodEmoji = (mood: string) => {
    switch (mood) {
      case 'happy':
        return <Smile className="w-4 h-4 text-emerald-500" />;
      case 'calm':
        return <Smile className="w-4 h-4 text-teal-500" />;
      case 'okay':
        return <Meh className="w-4 h-4 text-amber-500" />;
      case 'sad':
        return <Frown className="w-4 h-4 text-blue-500" />;
      case 'anxious':
        return <AlertCircle className="w-4 h-4 text-orange-500" />;
      case 'overwhelmed':
        return <AlertCircle className="w-4 h-4 text-rose-500" />;
      default:
        return <Meh className="w-4 h-4 text-slate-400" />;
    }
  };

  // 7-day chronological slice for charts
  const chartData = [...moodHistory].slice(0, 7).reverse();

  // Check persistent low mood pattern (Scenario B)
  const distressCount = moodHistory.slice(0, 5).filter(
    (e) => e.mood === 'sad' || e.mood === 'overwhelmed' || e.mood === 'anxious'
  ).length;

  return (
    <div className="space-y-8 pb-24">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 font-display">
            Your Weekly Feelings &amp; Sleep
          </h1>
          <p className="text-xs sm:text-sm text-slate-600">
            See how your sleep hours and daily moods connect over time.
          </p>
        </div>

        <button
          onClick={() => setCurrentView('checkin')}
          className="px-4 py-2.5 rounded-xl bg-rose-500 hover:bg-rose-600 text-white font-semibold text-xs transition-colors self-start sm:self-auto flex items-center gap-1.5 shadow-xs"
        >
          <Calendar className="w-4 h-4" />
          Log Today&apos;s Check-in
        </button>
      </div>

      {/* Gentle Pattern Notification */}
      {distressCount >= 3 && (
        <div className="p-5 rounded-3xl bg-rose-50/90 border border-rose-200 space-y-3">
          <div className="flex items-center gap-2 text-rose-900 font-bold text-sm">
            <Sparkles className="w-5 h-5 text-rose-500 shrink-0" />
            A Gentle Note: You have felt low or tired for several days
          </div>
          <p className="text-xs sm:text-sm text-rose-800 leading-relaxed">
            We noticed you reported feeling sad, anxious, or overwhelmed on <strong>{distressCount} of your last 5 check-ins</strong>, with broken sleep. Feeling this way does not mean you are a bad mother. It simply means you need more rest and care. Consider speaking with a doctor or asking your family to help you today.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              onClick={() => setCurrentView('doctor-directory')}
              className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-semibold text-xs flex items-center gap-1.5 transition-colors shadow-xs"
            >
              Find a Caring Doctor
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setCurrentView('need-help')}
              className="px-4 py-2 rounded-xl bg-white border border-rose-300 text-rose-700 font-semibold text-xs hover:bg-rose-100/50 transition-colors"
            >
              Ask Family for Help
            </button>
          </div>
        </div>
      )}

      {/* Interactive Visual Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart 1: 7-Day Sleep Duration vs Stress Curve */}
        <div className="bg-white rounded-3xl border border-rose-100 p-6 space-y-4 shadow-xs">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-slate-900 text-base font-display">
                Sleep Duration vs. Stress
              </h3>
              <p className="text-xs text-slate-500">
                Visualizing how broken sleep influences emotional stress
              </p>
            </div>
            <div className="flex items-center gap-3 text-[11px] font-medium text-slate-500">
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-full bg-indigo-500 inline-block" /> Sleep (hrs)
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block" /> Stress (/10)
              </span>
            </div>
          </div>

          {/* SVG Chart */}
          <div className="h-56 w-full flex items-end gap-2 pt-6 pb-2 border-b border-slate-100">
            {chartData.map((d, idx) => {
              const sleepHeightPercent = Math.min(100, (d.sleepHours / 10) * 100);
              const stressHeightPercent = (d.stressLevel / 10) * 100;
              return (
                <div key={idx} className="flex-1 flex flex-col items-center h-full justify-end group relative">
                  {/* Tooltip on hover */}
                  <div className="absolute -top-10 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-900 text-white text-[10px] p-1.5 rounded-md shadow-lg pointer-events-none z-20 whitespace-nowrap">
                    Sleep: {d.sleepHours}h · Stress: {d.stressLevel}/10
                  </div>

                  <div className="w-full flex items-end justify-center gap-1 h-full">
                    {/* Sleep bar */}
                    <div
                      style={{ height: `${sleepHeightPercent}%` }}
                      className="w-1/2 bg-indigo-400 hover:bg-indigo-500 rounded-t-md transition-all"
                    />
                    {/* Stress bar */}
                    <div
                      style={{ height: `${stressHeightPercent}%` }}
                      className="w-1/2 bg-rose-400 hover:bg-rose-500 rounded-t-md transition-all"
                    />
                  </div>

                  <span className="text-[10px] text-slate-400 mt-2 font-mono">
                    {d.date.slice(5)}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="text-[11px] text-slate-500 italic flex items-center gap-1.5">
            <Info className="w-3.5 h-3.5 text-slate-400" />
            Tip: Postpartum stress consistently climbs when night sleep drops below 4 hours.
          </div>
        </div>

        {/* Chart 2: 7-Day Emotional Trajectory */}
        <div className="bg-white rounded-3xl border border-rose-100 p-6 space-y-4 shadow-xs">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-slate-900 text-base font-display">
                Emotional Trajectory
              </h3>
              <p className="text-xs text-slate-500">
                Pattern of recorded feelings (Happy to Overwhelmed)
              </p>
            </div>
            <span className="text-xs text-slate-400 font-mono">7 Days</span>
          </div>

          <div className="h-56 w-full flex items-center justify-between relative px-2 border-b border-slate-100">
            {/* Guide lines */}
            <div className="absolute inset-x-0 top-6 border-b border-slate-100 text-[10px] text-slate-400">Happy / Calm</div>
            <div className="absolute inset-x-0 top-24 border-b border-slate-100 text-[10px] text-slate-400">Okay</div>
            <div className="absolute inset-x-0 top-40 border-b border-slate-100 text-[10px] text-slate-400">Sad / Overwhelmed</div>

            {chartData.map((d, idx) => {
              const score = getMoodScore(d.mood); // 1 to 5
              const topPos = 180 - (score * 32);

              return (
                <div key={idx} className="flex flex-col items-center z-10">
                  <div
                    style={{ marginTop: `${topPos}px` }}
                    className="p-2 rounded-xl bg-white border border-rose-200 shadow-xs hover:scale-110 transition-transform"
                    title={`${d.date}: ${d.mood}`}
                  >
                    {getMoodEmoji(d.mood)}
                  </div>
                  <span className="text-[10px] text-slate-500 mt-2 font-mono capitalize">
                    {d.mood.slice(0, 3)}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="text-[11px] text-slate-500 italic flex items-center gap-1.5">
            <Heart className="w-3.5 h-3.5 text-rose-400" />
            Fluctuations are natural. Tracking helps uncover what days offered you relief.
          </div>
        </div>
      </div>

      {/* Historical Logs List */}
      <div className="bg-white rounded-3xl border border-rose-100 p-6 space-y-5 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="font-bold text-slate-900 text-base font-display">
              Previous Daily Check-in Log
            </h3>
            <p className="text-xs text-slate-500">
              Showing {filteredEntries.length} total entries
            </p>
          </div>

          {/* Filter toggle */}
          <div className="bg-slate-100 p-1 rounded-xl flex items-center gap-1 self-start sm:self-auto">
            <button
              onClick={() => setFilterMode('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                filterMode === 'all'
                  ? 'bg-white text-slate-900 shadow-xs font-semibold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              All Records
            </button>
            <button
              onClick={() => setFilterMode('distress')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                filterMode === 'distress'
                  ? 'bg-rose-500 text-white shadow-xs font-semibold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              High Distress Days Only
            </button>
          </div>
        </div>

        <div className="space-y-3">
          {filteredEntries.map((entry) => (
            <div
              key={entry.id}
              className="p-4 rounded-2xl border border-slate-200 hover:border-rose-200 transition-colors space-y-2 bg-white"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-xl bg-slate-50 border border-slate-100">
                    {getMoodEmoji(entry.mood)}
                  </div>
                  <div>
                    <span className="font-bold capitalize text-slate-900 text-sm">
                      {entry.mood}
                    </span>
                    <div className="text-xs text-slate-400">
                      {entry.date} · {entry.time}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-xs font-mono">
                  <span className="text-slate-600">
                    Sleep: <strong className="text-slate-900">{entry.sleepHours}h</strong>
                  </span>
                  <span className="text-slate-600">
                    Stress: <strong className="text-rose-600">{entry.stressLevel}/10</strong>
                  </span>
                  <span className="text-slate-600">
                    Support: <strong className="text-teal-600">{entry.emotionalSupportRating}/10</strong>
                  </span>
                </div>
              </div>

              {entry.notes && (
                <div className="p-3 rounded-xl bg-slate-50 text-xs text-slate-700 italic border-l-2 border-rose-300">
                  &ldquo;{entry.notes}&rdquo;
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
