import React from 'react';
import { useApp } from '../context/AppContext';
import {
  Heart,
  MessageCircleHeart,
  HeartHandshake,
  Users,
  Stethoscope,
  Sparkles,
  Moon,
  Activity,
  Calendar,
  Smile,
  Meh,
  Frown,
  AlertCircle,
  Clock,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Wind,
} from 'lucide-react';

export const MotherDashboardView: React.FC = () => {
  const {
    motherProfile,
    moodHistory,
    setCurrentView,
    openCrisisModal,
    carePlan,
    toggleCareItem,
    helpRequests,
  } = useApp();

  const latestCheckin = moodHistory[0];

  const getMoodEmoji = (mood: string) => {
    switch (mood) {
      case 'happy':
        return <Smile className="w-5 h-5 text-emerald-500" />;
      case 'calm':
        return <Smile className="w-5 h-5 text-teal-500" />;
      case 'okay':
        return <Meh className="w-5 h-5 text-amber-500" />;
      case 'sad':
        return <Frown className="w-5 h-5 text-blue-500" />;
      case 'anxious':
        return <AlertCircle className="w-5 h-5 text-orange-500" />;
      case 'overwhelmed':
        return <AlertCircle className="w-5 h-5 text-rose-500" />;
      default:
        return <Meh className="w-5 h-5 text-slate-400" />;
    }
  };

  const getStageTitle = (stage: string) => {
    switch (stage) {
      case '0_to_6_weeks_postpartum':
        return 'Early Postpartum (0-6 Weeks)';
      case '6_to_12_weeks_postpartum':
        return '6 to 12 Weeks Postpartum';
      case '3_to_6_months_postpartum':
        return '3 to 6 Months Postpartum';
      case 'first_trimester':
        return 'First Trimester Pregnancy';
      case 'second_trimester':
        return 'Second Trimester Pregnancy';
      case 'third_trimester':
        return 'Third Trimester Pregnancy';
      default:
        return 'Postpartum Journey';
    }
  };

  return (
    <div className="space-y-8 pb-24">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-rose-100/80 via-pink-100/70 to-purple-100/80 p-6 sm:p-8 border border-rose-200/80 shadow-xs">
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/80 border border-rose-200 text-rose-700 text-xs font-semibold">
              <Heart className="w-3.5 h-3.5 fill-rose-200 text-rose-500" />
              <span>{getStageTitle(motherProfile.stage)}</span>
              {motherProfile.babyName && (
                <>
                  <span aria-hidden="true" className="text-slate-300">·</span>
                  <span>Baby {motherProfile.babyName}</span>
                </>
              )}
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 font-display">
              Good day, {motherProfile.preferredName || motherProfile.name}
            </h1>
            <p className="text-sm text-slate-700 leading-relaxed">
              You are doing a courageous, gentle job. Even on days when simply breathing and getting through the hour was everything—that was more than enough.
            </p>
          </div>

          {/* Quick Check-in CTA or Status */}
          <div className="bg-white/90 backdrop-blur-md p-4 rounded-2xl border border-rose-200 shadow-xs shrink-0 w-full sm:w-auto">
            <div className="flex items-center justify-between gap-4 mb-2">
              <span className="text-xs uppercase tracking-wider font-semibold text-slate-500">
                Latest Check-in
              </span>
              <span className="text-[11px] text-slate-400">
                {latestCheckin ? latestCheckin.time : 'Today'}
              </span>
            </div>

            {latestCheckin ? (
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-slate-50 border border-slate-200">
                  {getMoodEmoji(latestCheckin.mood)}
                </div>
                <div>
                  <div className="capitalize font-bold text-sm text-slate-900">
                    Feeling {latestCheckin.mood}
                  </div>
                  <div className="text-xs text-slate-500">
                    Sleep: {latestCheckin.sleepHours}h · Stress: {latestCheckin.stressLevel}/10
                  </div>
                </div>
                <button
                  onClick={() => setCurrentView('checkin')}
                  className="ml-auto px-3 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-semibold transition-colors"
                >
                  Update
                </button>
              </div>
            ) : (
              <button
                onClick={() => setCurrentView('checkin')}
                className="w-full py-2 px-4 rounded-xl bg-rose-500 hover:bg-rose-600 text-white font-medium text-xs flex items-center justify-center gap-2 transition-colors"
              >
                Log Today&apos;s Feelings
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Prominent Help Request Button: "I NEED HELP, BUT CAN'T EXPLAIN" */}
      <div className="rounded-3xl bg-gradient-to-r from-rose-500 via-pink-600 to-rose-600 text-white p-6 sm:p-7 shadow-lg shadow-rose-500/15 relative overflow-hidden">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 relative z-10">
          <div className="space-y-1.5 max-w-xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-rose-100 text-xs font-semibold">
              <HeartHandshake className="w-3.5 h-3.5" />
              <span>Easy Help for Mothers</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold font-display">
              I Need Help, But Can&apos;t Explain
            </h2>
            <p className="text-rose-100 text-xs sm:text-sm leading-relaxed">
              When you feel exhausted or tearful and cannot find the right words, don&apos;t worry. Tap a simple ready-made request to let your loved ones know what you need.
            </p>
          </div>

          <button
            onClick={() => setCurrentView('need-help')}
            className="px-6 py-3.5 rounded-2xl bg-white text-rose-600 hover:bg-rose-50 font-bold text-sm shadow-md active:scale-95 transition-all flex items-center gap-2 shrink-0"
          >
            Send Help Request
            <ArrowRight className="w-4 h-4 text-rose-500" />
          </button>
        </div>
      </div>

      {/* 2x2 Quick Health & Support Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: AI Companion */}
        <div
          onClick={() => setCurrentView('chat')}
          className="p-5 rounded-3xl bg-white border border-rose-100 hover:border-rose-300 hover:shadow-md transition-all cursor-pointer group space-y-3"
        >
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-rose-400 to-pink-500 text-white flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
            <MessageCircleHeart className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-slate-900 text-base group-hover:text-rose-600 transition-colors">
              MAA Companion (AI Friend)
            </h3>
            <p className="text-xs text-slate-500 mt-1 leading-relaxed">
              Talk anytime in simple English or Hinglish. A safe friend who listens with zero judgment.
            </p>
          </div>
          <div className="text-xs font-semibold text-rose-600 flex items-center gap-1 pt-1">
            Talk to Companion &rarr;
          </div>
        </div>

        {/* Card 2: Daily Check-in & Reflections */}
        <div
          onClick={() => setCurrentView('checkin')}
          className="p-5 rounded-3xl bg-white border border-rose-100 hover:border-pink-300 hover:shadow-md transition-all cursor-pointer group space-y-3"
        >
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-pink-400 to-purple-500 text-white flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
            <Activity className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-slate-900 text-base group-hover:text-pink-600 transition-colors">
              How You Feel Today
            </h3>
            <p className="text-xs text-slate-500 mt-1 leading-relaxed">
              1-minute check-in to log your mood, sleep hours, and how much support you received.
            </p>
          </div>
          <div className="text-xs font-semibold text-pink-600 flex items-center gap-1 pt-1">
            Log Today&apos;s Feelings &rarr;
          </div>
        </div>

        {/* Card 3: Family Support */}
        <div
          onClick={() => setCurrentView('family-support')}
          className="p-5 rounded-3xl bg-white border border-rose-100 hover:border-purple-300 hover:shadow-md transition-all cursor-pointer group space-y-3"
        >
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-purple-400 to-indigo-500 text-white flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-slate-900 text-base group-hover:text-purple-600 transition-colors">
              Partner &amp; Family Help
            </h3>
            <p className="text-xs text-slate-500 mt-1 leading-relaxed">
              Connect your husband or family member so they know how to support you with practical help.
            </p>
          </div>
          <div className="text-xs font-semibold text-purple-600 flex items-center gap-1 pt-1">
            View Family Support &rarr;
          </div>
        </div>

        {/* Card 4: Specialists & Therapists */}
        <div
          onClick={() => setCurrentView('doctor-directory')}
          className="p-5 rounded-3xl bg-white border border-rose-100 hover:border-teal-300 hover:shadow-md transition-all cursor-pointer group space-y-3"
        >
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-teal-400 to-emerald-500 text-white flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
            <Stethoscope className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-slate-900 text-base group-hover:text-teal-600 transition-colors">
              Find a Caring Doctor
            </h3>
            <p className="text-xs text-slate-500 mt-1 leading-relaxed">
              Connect with understanding maternal counselors and doctors who specialize in postpartum care.
            </p>
          </div>
          <div className="text-xs font-semibold text-teal-600 flex items-center gap-1 pt-1">
            Explore Doctors &rarr;
          </div>
        </div>
      </div>

      {/* Middle Grid: Wellness Metrics + Postpartum Timeline */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Column 1 & 2: Recent Wellness Highlights */}
        <div className="lg:col-span-2 space-y-6">
          {/* Recent Mood & Sleep Metrics Card */}
          <div className="bg-white rounded-3xl border border-rose-100 p-6 space-y-5 shadow-xs">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-bold text-slate-900 text-lg font-display">
                  Recent Wellness & Sleep Snapshot
                </h3>
                <p className="text-xs text-slate-500">
                  Self-reported trends over the past 7 days
                </p>
              </div>
              <button
                onClick={() => setCurrentView('history')}
                className="text-xs font-semibold text-rose-600 hover:text-rose-700 flex items-center gap-1"
              >
                Detailed Trends &rarr;
              </button>
            </div>

            {/* 3 KPI Blocks */}
            <div className="grid grid-cols-3 gap-3">
              <div className="p-4 rounded-2xl bg-rose-50/60 border border-rose-100">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-rose-700 block">
                  Avg Sleep
                </span>
                <div className="text-2xl font-bold font-mono tabular-nums text-slate-900 mt-1">
                  4.5<span className="text-xs font-normal text-slate-500"> hrs/day</span>
                </div>
                <div className="text-[11px] text-rose-600 mt-1 flex items-center gap-1">
                  <Moon className="w-3 h-3" />
                  Fragmented night
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-purple-50/60 border border-purple-100">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-purple-700 block">
                  Stress Level
                </span>
                <div className="text-2xl font-bold font-mono tabular-nums text-slate-900 mt-1">
                  6.4<span className="text-xs font-normal text-slate-500"> /10</span>
                </div>
                <div className="text-[11px] text-purple-600 mt-1 flex items-center gap-1">
                  <Activity className="w-3 h-3" />
                  Moderate fatigue
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-teal-50/60 border border-teal-100">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-teal-700 block">
                  Support Felt
                </span>
                <div className="text-2xl font-bold font-mono tabular-nums text-slate-900 mt-1">
                  6.2<span className="text-xs font-normal text-slate-500"> /10</span>
                </div>
                <div className="text-[11px] text-teal-600 mt-1 flex items-center gap-1">
                  <Users className="w-3 h-3" />
                  Partner receptive
                </div>
              </div>
            </div>

            {/* Mini 7-day Mood Bar Graphic */}
            <div className="space-y-2 pt-2">
              <span className="text-xs font-semibold text-slate-600 block">
                Last 7 Check-in Records
              </span>
              <div className="grid grid-cols-7 gap-2">
                {moodHistory.slice(0, 7).reverse().map((entry, idx) => (
                  <div
                    key={entry.id || idx}
                    className="p-2.5 rounded-xl bg-slate-50 hover:bg-rose-50 border border-slate-100 flex flex-col items-center justify-center text-center transition-colors"
                  >
                    <span className="text-[10px] text-slate-400 font-mono">
                      {entry.date.slice(5)}
                    </span>
                    <div className="my-1">{getMoodEmoji(entry.mood)}</div>
                    <span className="text-[10px] font-medium capitalize text-slate-700 truncate w-full">
                      {entry.mood}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Maternal Journey Timeline */}
          <div className="bg-white rounded-3xl border border-rose-100 p-6 space-y-4 shadow-xs">
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-rose-500" />
              <h3 className="font-bold text-slate-900 text-lg font-display">
                Your Recovery Journey
              </h3>
            </div>

            <div className="relative pl-6 space-y-6 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-rose-100">
              {/* Point 1 */}
              <div className="relative">
                <div className="absolute -left-6 top-1 w-3.5 h-3.5 rounded-full bg-rose-500 border-2 border-white ring-2 ring-rose-200" />
                <div className="text-xs font-bold text-slate-900">
                  Days 2–14: Crying Spells &amp; Baby Blues
                </div>
                <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                  Your body goes through rapid hormonal shifts right after birth. Feeling tearful, sensitive, or emotional is completely normal.
                </p>
              </div>

              {/* Point 2 */}
              <div className="relative">
                <div className="absolute -left-6 top-1 w-3.5 h-3.5 rounded-full bg-rose-500 border-2 border-white ring-2 ring-rose-200" />
                <div className="text-xs font-bold text-slate-900">
                  Weeks 4–6: Feeling Deeply Tired
                </div>
                <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                  Broken night sleep adds up. Even when physical wounds heal, your mind feels exhausted. This is when family help is most needed.
                </p>
              </div>

              {/* Point 3 */}
              <div className="relative">
                <div className="absolute -left-6 top-1 w-3.5 h-3.5 rounded-full bg-slate-300 border-2 border-white" />
                <div className="text-xs font-bold text-slate-700">
                  Week 6+: Caring Doctor Checkup
                </div>
                <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                  A gentle visit with your doctor or counselor to check both your physical healing and your emotional well-being.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Column 3: Daily Care Plan & Breathing Tool */}
        <div className="space-y-6">
          {/* Quick Care Checklist */}
          <div className="bg-white rounded-3xl border border-rose-100 p-6 space-y-4 shadow-xs">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-rose-500" />
                <h3 className="font-bold text-slate-900 text-base font-display">
                  Today&apos;s Gentle Care Plan
                </h3>
              </div>
              <button
                onClick={() => setCurrentView('care-plan')}
                className="text-xs text-rose-600 font-semibold"
              >
                View All &rarr;
              </button>
            </div>
            <p className="text-xs text-slate-500">
              Optional, micro-steps to nurture your nervous system today:
            </p>

            <div className="space-y-2.5">
              {carePlan.slice(0, 4).map((item) => (
                <div
                  key={item.id}
                  onClick={() => toggleCareItem(item.id)}
                  className={`p-3 rounded-2xl border transition-all cursor-pointer flex items-start gap-3 ${
                    item.completed
                      ? 'bg-emerald-50/60 border-emerald-200 text-slate-600'
                      : 'bg-white border-slate-200 hover:border-rose-200 text-slate-800'
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded-lg border flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                      item.completed
                        ? 'bg-emerald-500 border-emerald-500 text-white'
                        : 'border-slate-300 bg-white'
                    }`}
                  >
                    {item.completed && <CheckCircle2 className="w-3.5 h-3.5" />}
                  </div>
                  <div className="min-w-0">
                    <div
                      className={`text-xs font-semibold leading-tight ${
                        item.completed ? 'line-through text-slate-400' : 'text-slate-900'
                      }`}
                    >
                      {item.title}
                    </div>
                    <div className="text-[11px] text-slate-500 mt-0.5 truncate">
                      {item.duration} · {item.description}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick 4-7-8 Breathing Teaser */}
          <div className="p-6 rounded-3xl bg-gradient-to-br from-teal-50 to-pink-50 border border-teal-100 space-y-3">
            <div className="flex items-center gap-2">
              <Wind className="w-5 h-5 text-teal-600" />
              <h4 className="font-bold text-slate-900 text-sm">
                4-7-8 Calming Breath
              </h4>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              When crying sounds trigger adrenaline or racing thoughts, regulate your vagus nerve in 2 minutes.
            </p>
            <button
              onClick={() => setCurrentView('care-plan')}
              className="w-full py-2.5 px-4 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-medium text-xs flex items-center justify-center gap-2 shadow-xs transition-colors"
            >
              Start Breathing Circle
            </button>
          </div>

          {/* Safety & Emergency Reassurance */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-600 space-y-2">
            <div className="flex items-center gap-1.5 font-semibold text-slate-800">
              <ShieldCheck className="w-4 h-4 text-rose-500" />
              <span>Safety & Helpline Quick Access</span>
            </div>
            <p className="text-[11px] leading-relaxed">
              Toll-free 24/7 Tele-MANAS maternal counselor: <strong className="text-slate-900 font-mono">14416</strong>. Immediate danger: <strong className="text-slate-900 font-mono">112</strong>.
            </p>
            <button
              onClick={openCrisisModal}
              className="text-[11px] font-semibold text-rose-600 hover:text-rose-700 underline"
            >
              Open Safety Information Screen &rarr;
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
