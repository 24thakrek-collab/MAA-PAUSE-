import React from 'react';
import { useApp } from '../context/AppContext';
import {
  Users,
  HeartHandshake,
  Heart,
  CheckCircle2,
  Clock,
  Sparkles,
  Phone,
  MessageSquare,
  Coffee,
  Moon,
  ShieldCheck,
  AlertTriangle,
} from 'lucide-react';

export const FamilyDashboardView: React.FC = () => {
  const {
    motherProfile,
    helpRequests,
    acknowledgeHelpRequest,
    moodHistory,
    setCurrentRole,
    setCurrentView,
  } = useApp();

  const partnerName = motherProfile.emergencyContact.name; // e.g., Rohan Sharma
  const motherName = motherProfile.preferredName || motherProfile.name;

  const latestRequest = helpRequests[0];

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-24">
      {/* Top Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-indigo-900 via-purple-900 to-slate-900 text-white shadow-md relative overflow-hidden">
        <div className="space-y-3 max-w-2xl relative z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/30 text-indigo-200 border border-indigo-400/30 text-xs font-semibold">
            <Users className="w-3.5 h-3.5" />
            <span>Family &amp; Partner Support · {partnerName}</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold font-display">
            How to Support {motherName} Today
          </h1>

          <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
            Welcome, {partnerName}. Taking care of a newborn while recovering is deeply tiring for a mother. This screen shows how {motherName} is feeling and gives simple ways you can help make her day easier.
          </p>

          <button
            onClick={() => {
              setCurrentRole('mother');
              setCurrentView('dashboard');
            }}
            className="text-xs text-rose-300 hover:text-rose-200 font-semibold underline pt-1 block"
          >
            &larr; Switch back to Mother Dashboard
          </button>
        </div>
      </div>

      {/* Incoming Silent Help Requests Feed */}
      <div className="bg-white rounded-3xl border border-indigo-100 p-6 sm:p-7 space-y-5 shadow-xs">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <HeartHandshake className="w-5 h-5 text-rose-500" />
            <h2 className="text-lg font-bold text-slate-900 font-display">
              Incoming Silent Help Requests from {motherName}
            </h2>
          </div>
          <span className="text-xs text-slate-500 font-mono">
            {helpRequests.length} total
          </span>
        </div>

        {helpRequests.length === 0 ? (
          <div className="p-8 text-center rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-500">
            No active help requests right now. Check in with {motherName} kindly with a warm cup of water.
          </div>
        ) : (
          <div className="space-y-4">
            {helpRequests.map((req) => (
              <div
                key={req.id}
                className={`p-5 rounded-2xl border transition-all space-y-3 ${
                  req.status === 'acknowledged' || req.status === 'in_action'
                    ? 'bg-slate-50/70 border-slate-200'
                    : 'bg-rose-50/60 border-rose-300 shadow-sm'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-black/5 pb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-900">
                      Dispatched {req.timestamp}
                    </span>
                    {req.requiresSilence && (
                      <span className="text-[10px] bg-purple-100 text-purple-800 px-2 py-0.5 rounded-full font-semibold">
                        Quiet Presence Requested
                      </span>
                    )}
                  </div>
                  <span
                    className={`text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-full self-start sm:self-auto ${
                      req.status === 'acknowledged'
                        ? 'bg-emerald-100 text-emerald-800'
                        : req.status === 'in_action'
                        ? 'bg-blue-100 text-blue-800'
                        : 'bg-rose-100 text-rose-800 animate-pulse'
                    }`}
                  >
                    Status: {req.status}
                  </span>
                </div>

                <div className="text-xs sm:text-sm text-slate-800 leading-relaxed font-sans bg-white p-3.5 rounded-xl border border-slate-200/80">
                  <p className="whitespace-pre-wrap">{req.message}</p>
                </div>

                {/* Practical Action Recommendations for Partner */}
                <div className="p-3.5 rounded-xl bg-indigo-50/80 text-xs text-indigo-900 space-y-1">
                  <span className="font-semibold block text-[11px] uppercase tracking-wider text-indigo-700">
                    💡 Suggested Supportive Action for {partnerName}:
                  </span>
                  <p className="leading-relaxed">
                    {req.templateKey === 'listen'
                      ? "Sit next to her quietly without your phone. Do not say 'Cheer up' or try to solve every problem right now—listen and validate her feelings: 'I hear you, you have been carrying so much'."
                      : req.templateKey === 'overwhelmed'
                      ? 'Step in immediately: take the baby, change diapers, wash bottles, and ask her to lay down in a dark room for 90 minutes of sleep.'
                      : req.templateKey === 'doctor'
                      ? 'Offer to look through the doctor directory together and manage the calendar booking so she does not bear administrative exhaustion.'
                      : 'Be physically present. Bring warm food or water, speak softly, and let her know she is completely safe.'}
                  </p>
                </div>

                {/* Response actions for partner */}
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  {req.status !== 'acknowledged' && req.status !== 'in_action' && (
                    <button
                      onClick={() => acknowledgeHelpRequest(req.id, 'acknowledged')}
                      className="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs flex items-center gap-1.5 transition-colors shadow-xs"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Acknowledge Alert
                    </button>
                  )}
                  {req.status !== 'in_action' && (
                    <button
                      onClick={() => acknowledgeHelpRequest(req.id, 'in_action')}
                      className="px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs flex items-center gap-1.5 transition-colors"
                    >
                      <Clock className="w-3.5 h-3.5" />
                      On My Way / Helping Now
                    </button>
                  )}
                  <a
                    href={`tel:${motherProfile.emergencyContact.phone}`}
                    className="px-3.5 py-1.5 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 font-medium text-xs flex items-center gap-1.5 transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    Call Gently
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Consented Wellness Summary for Partner */}
      <div className="bg-white rounded-3xl border border-indigo-100 p-6 space-y-4 shadow-xs">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-purple-600" />
            <h3 className="font-bold text-slate-900 text-base font-display">
              {motherName}&apos;s Consented Health Insights
            </h3>
          </div>
          <span className="text-[11px] text-teal-700 bg-teal-50 px-2 py-0.5 rounded-md font-medium">
            Explicitly Approved by Mother
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 rounded-2xl bg-indigo-50/60 border border-indigo-100">
            <span className="text-[11px] font-semibold text-indigo-700 uppercase tracking-wider block">
              Recent Average Sleep
            </span>
            <div className="text-2xl font-bold font-mono text-slate-900 mt-1">
              4.5 <span className="text-xs font-normal text-slate-500">hrs/day</span>
            </div>
            <p className="text-[11px] text-slate-500 mt-1">
              Broken into 90-minute stretches. High sleep debt.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-purple-50/60 border border-purple-100">
            <span className="text-[11px] font-semibold text-purple-700 uppercase tracking-wider block">
              Predominant Emotion
            </span>
            <div className="text-xl font-bold text-slate-900 mt-1 capitalize">
              Vulnerable &amp; Tired
            </div>
            <p className="text-[11px] text-slate-500 mt-1">
              Hormonal drops are most acute during evening hours.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-rose-50/60 border border-rose-100">
            <span className="text-[11px] font-semibold text-rose-700 uppercase tracking-wider block">
              Support Felt
            </span>
            <div className="text-2xl font-bold font-mono text-slate-900 mt-1">
              6.2 <span className="text-xs font-normal text-slate-500">/ 10</span>
            </div>
            <p className="text-[11px] text-slate-500 mt-1">
              She appreciates your practical help with chores.
            </p>
          </div>
        </div>
      </div>

      {/* Guide: What Partners Can Do Right Now */}
      <div className="bg-white rounded-3xl border border-indigo-100 p-6 space-y-4 shadow-xs">
        <h3 className="font-bold text-slate-900 text-base font-display">
          Partner Guide: Real Ways to Help Right Now
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-2xl bg-emerald-50/50 border border-emerald-100 space-y-1.5">
            <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-800">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              What HELPS Deeply
            </div>
            <ul className="text-xs text-emerald-950 space-y-1 list-disc list-inside leading-relaxed">
              <li>Taking the baby out of the bedroom so she gets 2 hours of quiet sleep.</li>
              <li>Bringing a filled water bottle and nourishing warm food without asking.</li>
              <li>Washing and sterilizing pump parts and bottles proactively.</li>
              <li>Saying: &quot;You are a wonderful mother, and I am here with you.&quot;</li>
            </ul>
          </div>

          <div className="p-4 rounded-2xl bg-rose-50/50 border border-rose-100 space-y-1.5">
            <div className="flex items-center gap-1.5 text-xs font-bold text-rose-800">
              <AlertTriangle className="w-4 h-4 text-rose-600" />
              What HURTS (Even with good intentions)
            </div>
            <ul className="text-xs text-rose-950 space-y-1 list-disc list-inside leading-relaxed">
              <li>Asking &quot;Why are you crying? The baby is healthy!&quot; (Invalidating).</li>
              <li>Inviting visitors over without her enthusiastic consent.</li>
              <li>Expecting her to manage dinner or clean the house.</li>
              <li>Comparing her recovery to social media or relatives.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
