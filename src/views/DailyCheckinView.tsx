import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { MoodType } from '../types';
import {
  Smile,
  Meh,
  Frown,
  AlertCircle,
  Moon,
  Activity,
  Heart,
  MessageCircle,
  CheckCircle2,
  Sparkles,
  Info,
} from 'lucide-react';
import confetti from 'canvas-confetti';

const MOOD_OPTIONS: { type: MoodType; label: string; desc: string; color: string }[] = [
  { type: 'happy', label: 'Happy', desc: 'Feeling joyful & bonded', color: 'border-emerald-300 bg-emerald-50 text-emerald-800' },
  { type: 'calm', label: 'Calm', desc: 'Peaceful, settled rhythm', color: 'border-teal-300 bg-teal-50 text-teal-800' },
  { type: 'okay', label: 'Okay', desc: 'Getting through routine', color: 'border-amber-300 bg-amber-50 text-amber-800' },
  { type: 'sad', label: 'Sad', desc: 'Tearful, heavy heart', color: 'border-blue-300 bg-blue-50 text-blue-800' },
  { type: 'anxious', label: 'Anxious', desc: 'Racing thoughts, worry', color: 'border-orange-300 bg-orange-50 text-orange-800' },
  { type: 'overwhelmed', label: 'Overwhelmed', desc: 'Drained, cannot cope', color: 'border-rose-300 bg-rose-50 text-rose-800' },
];

export const DailyCheckinView: React.FC = () => {
  const { addMoodEntry, setCurrentView, moodHistory } = useApp();

  const [mood, setMood] = useState<MoodType>('okay');
  const [sleepHours, setSleepHours] = useState<number>(5.0);
  const [sleepQuality, setSleepQuality] = useState<number>(5);
  const [stressLevel, setStressLevel] = useState<number>(6);
  const [emotionalSupportRating, setEmotionalSupportRating] = useState<number>(6);
  const [wantToTalk, setWantToTalk] = useState<boolean>(true);
  const [notes, setNotes] = useState<string>('');
  const [submitted, setSubmitted] = useState<boolean>(false);

  // Check if recent check-ins show persistent distress
  const recentDistressCount = moodHistory.slice(0, 4).filter(
    (m) => m.mood === 'sad' || m.mood === 'anxious' || m.mood === 'overwhelmed' || m.stressLevel >= 7
  ).length;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const todayStr = new Date().toISOString().split('T')[0];
    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    addMoodEntry({
      date: todayStr,
      time: timeStr,
      mood,
      sleepHours,
      sleepQuality,
      stressLevel,
      emotionalSupportRating,
      wantToTalk,
      notes: notes.trim() || undefined,
    });

    setSubmitted(true);
    try {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#F472B6', '#C084FC', '#2DD4BF'],
      });
    } catch {
      // Confetti fallback
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6 pb-24">
      {/* Header */}
      <div className="space-y-1">
        <h1 className="text-2xl font-bold text-slate-900 font-display">
          Daily Emotional Check-in
        </h1>
        <p className="text-xs sm:text-sm text-slate-600">
          Takes 45 seconds. Name what is true for your mind and body without judgment.
        </p>
      </div>

      {submitted ? (
        <div className="p-8 rounded-3xl bg-white border border-rose-100 text-center space-y-5 shadow-sm">
          <div className="w-16 h-16 rounded-3xl bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <div className="space-y-2">
            <h2 className="text-xl font-bold text-slate-900 font-display">
              Thank you for honoring your feelings
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
              Your check-in has been privately recorded. Checking in with yourself is an act of gentle self-preservation.
            </p>
          </div>

          {/* Gentle recommendation if persistent distress was noted */}
          {(mood === 'sad' || mood === 'overwhelmed' || mood === 'anxious' || recentDistressCount >= 3) && (
            <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-left space-y-2">
              <div className="flex items-center gap-2 text-rose-800 font-bold text-xs">
                <Sparkles className="w-4 h-4 text-rose-500" />
                A Gentle Note on Your Pattern
              </div>
              <p className="text-xs text-rose-700 leading-relaxed">
                We noticed you have reported emotional heaviness, broken sleep, or anxiety across multiple days. While postpartum hormonal adjustments are normal, you do not have to carry this alone. Please consider speaking to a maternal healthcare specialist or letting someone you trust hold space for you today.
              </p>
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <button
                  onClick={() => setCurrentView('doctor-directory')}
                  className="px-3.5 py-1.5 rounded-xl bg-rose-600 text-white text-xs font-semibold hover:bg-rose-700 transition-colors"
                >
                  Explore Maternal Specialists
                </button>
                <button
                  onClick={() => setCurrentView('need-help')}
                  className="px-3.5 py-1.5 rounded-xl bg-white border border-rose-300 text-rose-700 text-xs font-semibold hover:bg-rose-50 transition-colors"
                >
                  Send Silent Help Request to Partner
                </button>
              </div>
            </div>
          )}

          <div className="pt-2 flex justify-center gap-3">
            <button
              onClick={() => setCurrentView('dashboard')}
              className="px-5 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-colors"
            >
              Back to Dashboard
            </button>
            <button
              onClick={() => setCurrentView('history')}
              className="px-5 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 text-xs font-semibold hover:bg-slate-50 transition-colors"
            >
              View Wellness Trends
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="bg-white rounded-3xl border border-rose-100 p-6 sm:p-8 space-y-7 shadow-xs">
          {/* Question 1: Mood */}
          <div className="space-y-3">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
              1. How are you feeling right now?
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {MOOD_OPTIONS.map((item) => {
                const isSelected = mood === item.type;
                return (
                  <button
                    key={item.type}
                    type="button"
                    onClick={() => setMood(item.type)}
                    className={`p-3 rounded-2xl border text-left transition-all ${
                      isSelected
                        ? `${item.color} font-semibold ring-2 ring-rose-400 shadow-xs`
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-bold capitalize">{item.label}</span>
                      {item.type === 'happy' || item.type === 'calm' ? (
                        <Smile className="w-4 h-4 text-emerald-500" />
                      ) : item.type === 'okay' ? (
                        <Meh className="w-4 h-4 text-amber-500" />
                      ) : (
                        <AlertCircle className="w-4 h-4 text-rose-500" />
                      )}
                    </div>
                    <p className="text-[11px] opacity-80 leading-tight">{item.desc}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Question 2: Sleep */}
          <div className="space-y-3 p-4 rounded-2xl bg-slate-50 border border-slate-200">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                <Moon className="w-4 h-4 text-indigo-500" />
                2. How was your sleep in the last 24 hours?
              </label>
              <span className="text-xs font-mono font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-md">
                {sleepHours} Hours total
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="12"
              step="0.5"
              value={sleepHours}
              onChange={(e) => setSleepHours(parseFloat(e.target.value))}
              className="w-full accent-rose-500"
            />
            <div className="flex justify-between text-[10px] text-slate-400 font-mono">
              <span>0h (Severely broken)</span>
              <span>4h</span>
              <span>8h</span>
              <span>12h+ (Rested)</span>
            </div>

            <div className="pt-2 flex items-center justify-between">
              <span className="text-xs text-slate-600">Sleep restfulness quality (1–10):</span>
              <span className="text-xs font-bold text-slate-900 font-mono">{sleepQuality}/10</span>
            </div>
            <input
              type="range"
              min="1"
              max="10"
              value={sleepQuality}
              onChange={(e) => setSleepQuality(parseInt(e.target.value, 10))}
              className="w-full accent-indigo-500"
            />
          </div>

          {/* Question 3: Stress / Overwhelm */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                <Activity className="w-4 h-4 text-rose-500" />
                3. How stressed or overwhelmed do you feel?
              </label>
              <span className="text-xs font-mono font-bold text-rose-600 bg-rose-50 px-2 py-0.5 rounded-md">
                {stressLevel} / 10
              </span>
            </div>
            <input
              type="range"
              min="1"
              max="10"
              value={stressLevel}
              onChange={(e) => setStressLevel(parseInt(e.target.value, 10))}
              className="w-full accent-rose-500"
            />
            <div className="flex justify-between text-[10px] text-slate-400">
              <span>1 (Very calm)</span>
              <span>5 (Manageable)</span>
              <span>10 (Overwhelming overload)</span>
            </div>
          </div>

          {/* Question 4: Emotional Support */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                <Heart className="w-4 h-4 text-pink-500" />
                4. Do you feel emotionally supported by those around you?
              </label>
              <span className="text-xs font-mono font-bold text-teal-600 bg-teal-50 px-2 py-0.5 rounded-md">
                {emotionalSupportRating} / 10
              </span>
            </div>
            <input
              type="range"
              min="1"
              max="10"
              value={emotionalSupportRating}
              onChange={(e) => setEmotionalSupportRating(parseInt(e.target.value, 10))}
              className="w-full accent-teal-500"
            />
            <div className="flex justify-between text-[10px] text-slate-400">
              <span>1 (Completely alone)</span>
              <span>5 (Somewhat)</span>
              <span>10 (Deeply held &amp; supported)</span>
            </div>
          </div>

          {/* Question 5: Desire to talk */}
          <div className="space-y-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
              5. Would you like to talk to someone today?
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setWantToTalk(true)}
                className={`py-2.5 px-4 rounded-xl border text-xs font-medium transition-all ${
                  wantToTalk
                    ? 'bg-rose-50 border-rose-400 text-rose-800 font-semibold ring-1 ring-rose-400'
                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                Yes, I need someone to talk with
              </button>
              <button
                type="button"
                onClick={() => setWantToTalk(false)}
                className={`py-2.5 px-4 rounded-xl border text-xs font-medium transition-all ${
                  !wantToTalk
                    ? 'bg-purple-50 border-purple-400 text-purple-800 font-semibold ring-1 ring-purple-400'
                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                No, I just need quiet rest
              </button>
            </div>
          </div>

          {/* Optional Notes */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
              Optional Journal Note (Private to you)
            </label>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="What felt heavy or peaceful today? Writing it down helps release it from your head..."
              className="w-full px-4 py-2.5 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-rose-400 text-xs sm:text-sm bg-slate-50 focus:bg-white transition-colors"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white font-bold text-sm shadow-md shadow-rose-500/20 active:scale-98 transition-all flex items-center justify-center gap-2"
          >
            Save Check-in
          </button>
        </form>
      )}
    </div>
  );
};
