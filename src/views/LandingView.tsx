import React from 'react';
import { useApp } from '../context/AppContext';
import {
  Heart,
  MessageCircleHeart,
  HeartHandshake,
  ShieldAlert,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Users,
  Brain,
  Stethoscope,
} from 'lucide-react';

export const LandingView: React.FC = () => {
  const { setCurrentView, setCurrentRole, loadScenario, openCrisisModal, login } = useApp();

  return (
    <div className="space-y-16 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-rose-50 via-pink-50/60 to-purple-50/70 border border-rose-100 p-8 sm:p-12 lg:p-16">
        <div className="max-w-3xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/80 border border-rose-200 text-rose-700 text-xs font-semibold shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-rose-500" />
            Dedicated to Maternal Mental Health &amp; Well-being
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 font-display leading-[1.15]">
            When a Mother Cannot Explain, <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 via-pink-600 to-purple-600">Help Her Be Heard.</span>
          </h1>

          <p className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-2xl">
            <strong>MAA-PAUSE</strong> is a silent, empathetic digital companion for mothers during pregnancy and postpartum. Designed for when words fail, sleep disappears, and exhaustion feels overwhelming—helping mothers express distress without shame, alert trusted family safely, and access professional care.
          </p>

          {/* Primary Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={() => login('mother')}
              className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white font-semibold text-sm shadow-md shadow-rose-500/20 active:scale-98 transition-all flex items-center gap-2"
            >
              Sign In to Mother Dashboard
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => {
                login('mother');
                setCurrentView('chat');
              }}
              className="px-5 py-3.5 rounded-2xl bg-white hover:bg-rose-50/80 border border-rose-200 text-slate-800 font-semibold text-sm shadow-xs transition-colors flex items-center gap-2"
            >
              <MessageCircleHeart className="w-4 h-4 text-rose-500" />
              Try MAA Companion AI
            </button>
            <button
              onClick={() => login('family')}
              className="px-5 py-3.5 rounded-2xl bg-white/70 hover:bg-white border border-purple-200 text-purple-900 font-medium text-sm transition-colors flex items-center gap-2"
            >
              <Users className="w-4 h-4 text-purple-600" />
              Explore Partner / Family View
            </button>
          </div>

          {/* Trust points */}
          <div className="pt-4 flex flex-wrap items-center gap-4 text-xs text-slate-600">
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-teal-600" />
              <span>Strict Private Storage & Consent</span>
            </div>
            <span aria-hidden="true" className="text-slate-300">·</span>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-rose-500" />
              <span>No Medical Jargon or Shame</span>
            </div>
            <span aria-hidden="true" className="text-slate-300">·</span>
            <div className="flex items-center gap-1.5">
              <Heart className="w-4 h-4 text-pink-500" />
              <span>24/7 Maternal Crisis Helplines</span>
            </div>
          </div>
        </div>
      </section>

      {/* The Reality: Why MAA-PAUSE Exists */}
      <section className="space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-display">
            The Silent Postpartum Crisis
          </h2>
          <p className="text-slate-600 text-sm leading-relaxed">
            Childbirth triggers the most precipitous hormonal drop in human biology. Society expects pure joy, leaving struggling mothers trapped in isolation and guilt.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-3xl bg-white border border-rose-100 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-2xl bg-rose-50 flex items-center justify-center text-rose-600 font-bold text-lg font-mono">
              1 in 5
            </div>
            <h3 className="font-bold text-slate-900 text-base">Mothers Face PPD or Anxiety</h3>
            <p className="text-slate-600 text-xs leading-relaxed">
              Postpartum depression and perinatal anxiety affect up to 20% of new mothers, yet more than 70% hide symptoms because of fear of judgment or being seen as inadequate.
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-white border border-rose-100 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-2xl bg-purple-50 flex items-center justify-center text-purple-600 font-bold text-lg font-mono">
              &quot;Can&apos;t Explain&quot;
            </div>
            <h3 className="font-bold text-slate-900 text-base">The Exhaustion Barrier</h3>
            <p className="text-slate-600 text-xs leading-relaxed">
              When crying all morning or running on 3 hours of broken sleep, crafting a coherent explanation to a well-meaning partner feels like an impossible cognitive mountain.
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-white border border-rose-100 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-2xl bg-teal-50 flex items-center justify-center text-teal-600 font-bold text-lg font-mono">
              0% Blame
            </div>
            <h3 className="font-bold text-slate-900 text-base">A Biological Reset, Not Failure</h3>
            <p className="text-slate-600 text-xs leading-relaxed">
              Distress during the Fourth Trimester is neurobiological and physical. With gentle human support, rest, and perinatal guidance, mothers recover completely.
            </p>
          </div>
        </div>
      </section>

      {/* The 4 Architectural Pillars of MAA-PAUSE */}
      <section className="space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-display">
            Four Layers of Empathetic Care
          </h2>
          <p className="text-slate-600 text-sm">
            Everything built into MAA-PAUSE is grounded in real maternal needs and anti-judgment ethics.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Pillar 1: AI Companion */}
          <div className="p-6 sm:p-8 rounded-3xl bg-white border border-rose-100 hover:border-rose-200 shadow-xs space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-pink-100 flex items-center justify-center text-pink-600">
              <Brain className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 font-display">
              1. MAA Companion (AI Safe Space)
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              Powered by Gemini AI, MAA Companion listens without unsolicited advice or judgment. It speaks natural English or Hinglish, assists with emotional expression, suggests calming micro-practices, and enforces strict ethical boundaries: never diagnosing or prescribing, while immediately prioritizing human intervention if severe danger arises.
            </p>
            <button
              onClick={() => {
                setCurrentRole('mother');
                setCurrentView('chat');
              }}
              className="text-xs font-semibold text-rose-600 hover:text-rose-700 flex items-center gap-1"
            >
              Open Companion Chat &rarr;
            </button>
          </div>

          {/* Pillar 2: I Need Help, But Can't Explain */}
          <div className="p-6 sm:p-8 rounded-3xl bg-white border border-rose-100 hover:border-rose-200 shadow-xs space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-rose-100 flex items-center justify-center text-rose-600">
              <HeartHandshake className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 font-display">
              2. &quot;I Need Help, But Can&apos;t Explain&quot; (Silent SOS)
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              Our signature feature. When a mother feels paralyzed, she can tap pre-formulated private cards like <em>&quot;Please listen without fixing&quot;</em> or <em>&quot;Take over baby care for 2 hours so I can sleep&quot;</em>. Sends simulated real-world alerts to her chosen trusted contact without forcing her to speak out loud.
            </p>
            <button
              onClick={() => {
                setCurrentRole('mother');
                setCurrentView('need-help');
              }}
              className="text-xs font-semibold text-rose-600 hover:text-rose-700 flex items-center gap-1"
            >
              Test Silent SOS Feature &rarr;
            </button>
          </div>

          {/* Pillar 3: Family Support & Partner Hub */}
          <div className="p-6 sm:p-8 rounded-3xl bg-white border border-rose-100 hover:border-rose-200 shadow-xs space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-purple-100 flex items-center justify-center text-purple-600">
              <Users className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 font-display">
              3. Family Support & Partner Action Guide
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              Family members frequently want to help but don&apos;t know what to do. The Partner Hub transforms vague anxiety into concrete acts of care: taking night shifts, bringing nourishing warm food, avoiding toxic positivity, and respecting privacy boundaries that the mother controls.
            </p>
            <button
              onClick={() => {
                setCurrentRole('family');
                setCurrentView('family-dashboard');
              }}
              className="text-xs font-semibold text-purple-600 hover:text-purple-700 flex items-center gap-1"
            >
              View Partner Action Hub &rarr;
            </button>
          </div>

          {/* Pillar 4: Doctor & Therapist Connection */}
          <div className="p-6 sm:p-8 rounded-3xl bg-white border border-rose-100 hover:border-rose-200 shadow-xs space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-teal-100 flex items-center justify-center text-teal-600">
              <Stethoscope className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 font-display">
              4. Perinatal Specialist Connection
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              Curated directory of reproductive psychiatrists, clinical psychologists, and certified postpartum doulas. Mothers can explore slots, request video or audio consultations, and decide with one tap whether to share their recent mood history to save repeating their painful story.
            </p>
            <button
              onClick={() => {
                setCurrentRole('mother');
                setCurrentView('doctor-directory');
              }}
              className="text-xs font-semibold text-teal-600 hover:text-teal-700 flex items-center gap-1"
            >
              Browse Specialists Directory &rarr;
            </button>
          </div>
        </div>
      </section>

      {/* How MAA-PAUSE Supports You in Everyday Moments */}
      <section className="p-8 rounded-3xl bg-slate-900 text-white space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs text-rose-400 font-semibold uppercase tracking-wider">
              Easy Steps for Everyday Motherhood
            </span>
            <h3 className="text-2xl font-bold font-display mt-1">
              How MAA-PAUSE Supports You Every Day
            </h3>
          </div>
          <button
            onClick={openCrisisModal}
            className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-medium text-xs flex items-center gap-2 self-start"
          >
            <ShieldAlert className="w-4 h-4" />
            Free 24/7 Helplines
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <button
            onClick={() => {
              login('mother');
              setCurrentView('chat');
            }}
            className="p-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 text-left space-y-2 transition-colors group"
          >
            <div className="text-rose-400 font-bold text-xs">When Feeling Alone</div>
            <h4 className="text-sm font-semibold text-white group-hover:text-rose-300">Talk to MAA Companion</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Express your feelings in simple English or Hinglish without fear of being judged.
            </p>
          </button>

          <button
            onClick={() => {
              login('mother');
              setCurrentView('checkin');
            }}
            className="p-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 text-left space-y-2 transition-colors group"
          >
            <div className="text-amber-400 font-bold text-xs">Daily Feelings</div>
            <h4 className="text-sm font-semibold text-white group-hover:text-amber-300">1-Minute Check-in</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Track your sleep and stress in a quick, simple way to understand your routine.
            </p>
          </button>

          <button
            onClick={() => {
              login('mother');
              setCurrentView('need-help');
            }}
            className="p-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 text-left space-y-2 transition-colors group"
          >
            <div className="text-pink-400 font-bold text-xs">Cannot Find Words</div>
            <h4 className="text-sm font-semibold text-white group-hover:text-pink-300">Silent Help Request</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Send a ready-made message to your partner or family without having to explain.
            </p>
          </button>

          <button
            onClick={() => {
              login('mother');
              setCurrentView('doctor-directory');
            }}
            className="p-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 text-left space-y-2 transition-colors group"
          >
            <div className="text-teal-400 font-bold text-xs">Professional Help</div>
            <h4 className="text-sm font-semibold text-white group-hover:text-teal-300">Talk to a Caring Doctor</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Find friendly doctors and counselors who specialize in caring for new mothers.
            </p>
          </button>

          <button
            onClick={openCrisisModal}
            className="p-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-red-500/30 text-left space-y-2 transition-colors group"
          >
            <div className="text-red-400 font-bold text-xs">Immediate Care</div>
            <h4 className="text-sm font-semibold text-white group-hover:text-red-300">Urgent Safety Help</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Instant free phone numbers (14416 / 112) for immediate human support.
            </p>
          </button>
        </div>
      </section>
    </div>
  );
};
