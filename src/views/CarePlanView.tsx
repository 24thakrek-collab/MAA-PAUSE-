import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { MATERNAL_KNOWLEDGE_CARDS } from '../data/mockData';
import {
  Sparkles,
  Wind,
  CheckCircle2,
  BookOpen,
  Users,
  Sun,
  HeartPulse,
  Play,
  Pause,
  RotateCcw,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';

export const CarePlanView: React.FC = () => {
  const { carePlan, toggleCareItem, setCurrentView } = useApp();

  // 4-7-8 Breathing Exercise State
  const [breathingActive, setBreathingActive] = useState(false);
  const [breathPhase, setBreathPhase] = useState<'Inhale (4s)' | 'Hold (7s)' | 'Exhale (8s)'>('Inhale (4s)');
  const [timerSeconds, setTimerSeconds] = useState(4);
  const [cyclesCompleted, setCyclesCompleted] = useState(0);

  // Knowledge base expansion state
  const [expandedKb, setExpandedKb] = useState<string | null>('kb-1');

  useEffect(() => {
    if (!breathingActive) return;

    const interval = setInterval(() => {
      setTimerSeconds((prev) => {
        if (prev > 1) return prev - 1;

        // Transition phases
        if (breathPhase === 'Inhale (4s)') {
          setBreathPhase('Hold (7s)');
          return 7;
        } else if (breathPhase === 'Hold (7s)') {
          setBreathPhase('Exhale (8s)');
          return 8;
        } else {
          setBreathPhase('Inhale (4s)');
          setCyclesCompleted((c) => c + 1);
          return 4;
        }
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [breathingActive, breathPhase]);

  const resetBreathing = () => {
    setBreathingActive(false);
    setBreathPhase('Inhale (4s)');
    setTimerSeconds(4);
    setCyclesCompleted(0);
  };

  const completedCount = carePlan.filter((c) => c.completed).length;

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-24">
      {/* Header */}
      <div className="space-y-1">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-100 text-rose-800 text-xs font-semibold mb-1">
          <Sparkles className="w-3.5 h-3.5 text-rose-600" />
          <span>Simple Daily Self-Care</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 font-display">
          Your Daily Care Plan
        </h1>
        <p className="text-xs sm:text-sm text-slate-600">
          Easy, gentle ideas to help you rest and feel better today. Pick what feels good to you.
        </p>
      </div>

      {/* Interactive 4-7-8 Breathing Circle */}
      <div className="rounded-3xl bg-gradient-to-br from-teal-900 via-indigo-900 to-slate-900 text-white p-6 sm:p-8 shadow-md space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-teal-500/20 text-teal-300 border border-teal-400/30 text-xs font-semibold">
              <Wind className="w-3.5 h-3.5" />
              <span>Calm Your Mind</span>
            </div>
            <h2 className="text-xl font-bold font-display">
              4-7-8 Gentle Breathing Exercise
            </h2>
            <p className="text-xs text-slate-300 max-w-md">
              A peaceful breathing exercise to help your body and mind relax in just 2 minutes when crying sounds or worry feel heavy.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto">
            <button
              onClick={() => setBreathingActive(!breathingActive)}
              className="px-4 py-2 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-900 font-bold text-xs flex items-center gap-1.5 shadow-sm transition-colors"
            >
              {breathingActive ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              <span>{breathingActive ? 'Pause' : 'Start Session'}</span>
            </button>
            <button
              onClick={resetBreathing}
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-slate-300 transition-colors"
              title="Reset timer"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* The Animated Circle */}
        <div className="py-6 flex flex-col items-center justify-center text-center space-y-4">
          <div className="relative w-48 h-48 sm:w-56 sm:h-56 flex items-center justify-center">
            {/* Outer pulsating ring */}
            <div
              className={`absolute inset-0 rounded-full border-2 border-teal-400/30 transition-transform duration-1000 ${
                breathingActive && breathPhase.startsWith('Inhale')
                  ? 'scale-125 opacity-80'
                  : breathingActive && breathPhase.startsWith('Hold')
                  ? 'scale-125 opacity-100 border-teal-400'
                  : 'scale-90 opacity-40'
              }`}
            />
            {/* Center Orb */}
            <div
              className={`w-36 h-36 sm:w-40 sm:h-40 rounded-full bg-gradient-to-tr from-teal-500 via-emerald-400 to-indigo-500 flex flex-col items-center justify-center shadow-xl shadow-teal-500/20 transition-all duration-1000 ${
                breathingActive && breathPhase.startsWith('Inhale')
                  ? 'scale-115'
                  : breathingActive && breathPhase.startsWith('Hold')
                  ? 'scale-115 ring-8 ring-teal-400/40'
                  : 'scale-90'
              }`}
            >
              <span className="text-3xl font-bold font-mono tabular-nums">
                {timerSeconds}s
              </span>
              <span className="text-xs uppercase tracking-wider font-semibold text-slate-900 mt-0.5">
                {breathPhase.split(' ')[0]}
              </span>
            </div>
          </div>

          <div className="text-xs text-teal-200">
            {breathingActive ? (
              <span>
                {breathPhase === 'Inhale (4s)'
                  ? 'Breathe in softly through your nose into your belly...'
                  : breathPhase === 'Hold (7s)'
                  ? 'Gently suspend your breath, relaxing your shoulders...'
                  : 'Release completely through your mouth with a gentle whoosh...'}
              </span>
            ) : (
              <span>Click &quot;Start Session&quot; to begin your calming cycle</span>
            )}
          </div>

          {cyclesCompleted > 0 && (
            <div className="text-[11px] text-teal-300 font-mono">
              Completed Cycles: {cyclesCompleted}
            </div>
          )}
        </div>
      </div>

      {/* Daily Suggestions Checklist */}
      <div className="bg-white rounded-3xl border border-rose-100 p-6 sm:p-8 space-y-6 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900 font-display">
              Personalized Micro-Care Actions
            </h2>
            <p className="text-xs text-slate-500">
              Pick 1 or 2 that feel feasible. Zero guilt if you only rest.
            </p>
          </div>
          <span className="text-xs font-semibold text-rose-700 bg-rose-50 px-3 py-1 rounded-full self-start sm:self-auto">
            {completedCount} of {carePlan.length} completed
          </span>
        </div>

        <div className="space-y-3">
          {carePlan.map((item) => (
            <div
              key={item.id}
              onClick={() => toggleCareItem(item.id)}
              className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-start gap-4 ${
                item.completed
                  ? 'bg-emerald-50/50 border-emerald-200 text-slate-500'
                  : 'bg-white border-slate-200 hover:border-rose-300'
              }`}
            >
              <div
                className={`w-6 h-6 rounded-lg border flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                  item.completed
                    ? 'bg-emerald-500 border-emerald-500 text-white'
                    : 'border-slate-300 bg-white'
                }`}
              >
                {item.completed && <CheckCircle2 className="w-4 h-4 stroke-[2.5]" />}
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <h3
                    className={`text-sm font-bold ${
                      item.completed ? 'line-through text-slate-400' : 'text-slate-900'
                    }`}
                  >
                    {item.title}
                  </h3>
                  <span className="text-[11px] text-slate-400 font-mono shrink-0">
                    {item.duration}
                  </span>
                </div>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Maternal Mental Health Knowledge Library */}
      <div className="bg-white rounded-3xl border border-rose-100 p-6 sm:p-8 space-y-4 shadow-xs">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-rose-500" />
            <h2 className="text-lg font-bold text-slate-900 font-display">
              Maternal Health Education &amp; Self-Compassion
            </h2>
          </div>
          <p className="text-xs text-slate-500">
            Validated perinatal facts to counter guilt and intrusive worry.
          </p>
        </div>

        <div className="space-y-3 pt-2">
          {MATERNAL_KNOWLEDGE_CARDS.map((card) => {
            const isExpanded = expandedKb === card.id;
            return (
              <div
                key={card.id}
                className="rounded-2xl border border-slate-200 overflow-hidden bg-slate-50/60 transition-colors"
              >
                <button
                  onClick={() => setExpandedKb(isExpanded ? null : card.id)}
                  className="w-full p-4 text-left flex items-center justify-between gap-3 hover:bg-slate-100/70 transition-colors"
                >
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">{card.title}</h3>
                    <p className="text-xs text-slate-500 mt-0.5">{card.summary}</p>
                  </div>
                  {isExpanded ? (
                    <ChevronUp className="w-4 h-4 text-slate-400 shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                  )}
                </button>

                {isExpanded && (
                  <div className="p-4 pt-1 bg-white border-t border-slate-200/80 text-xs text-slate-700 leading-relaxed">
                    {card.body}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
