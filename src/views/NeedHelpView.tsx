import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { HELP_TEMPLATES } from '../data/mockData';
import {
  HeartHandshake,
  CheckCircle2,
  Send,
  User,
  ShieldAlert,
  Smartphone,
  Eye,
  MessageSquare,
  Sparkles,
  Info,
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const NeedHelpView: React.FC = () => {
  const {
    trustedContacts,
    sendHelpRequest,
    motherProfile,
    setCurrentView,
    setCurrentRole,
    openCrisisModal,
    helpRequests,
  } = useApp();

  const [selectedTemplateKey, setSelectedTemplateKey] = useState<string>('listen');
  const [selectedContactId, setSelectedContactId] = useState<string>(trustedContacts[0]?.id || '');
  const [customNote, setCustomNote] = useState<string>('');
  const [shareMoodTrend, setShareMoodTrend] = useState<boolean>(true);
  const [requiresSilence, setRequiresSilence] = useState<boolean>(false);
  const [submittedRequest, setSubmittedRequest] = useState<any | null>(null);

  const selectedTemplate = HELP_TEMPLATES.find((t) => t.key === selectedTemplateKey) || HELP_TEMPLATES[0];
  const selectedContact = trustedContacts.find((c) => c.id === selectedContactId) || trustedContacts[0];

  const fullComposedMessage = customNote.trim()
    ? `${selectedTemplate.fullMessage}\n\nNote from ${motherProfile.preferredName || motherProfile.name}: "${customNote.trim()}"`
    : selectedTemplate.fullMessage;

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();

    // If urgent unsafe card chosen, offer crisis modal
    if (selectedTemplate.key === 'crisis_unsafe') {
      openCrisisModal();
    }

    const newReq = sendHelpRequest({
      templateKey: selectedTemplate.key,
      message: fullComposedMessage,
      recipientName: selectedContact.name,
      recipientRelationship: selectedContact.relationship,
      recipientPhone: selectedContact.phone,
      shareMoodTrend,
      requiresSilence,
    });

    setSubmittedRequest(newReq);
    try {
      confetti({
        particleCount: 40,
        spread: 50,
        colors: ['#F43F5E', '#FB7185', '#E879F9'],
      });
    } catch {
      // Confetti fallback
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 pb-24">
      {/* Header */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-100 text-rose-800 text-xs font-semibold">
          <HeartHandshake className="w-4 h-4 text-rose-600" />
          <span>Silent Communication Protocol</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 font-display">
          I Need Help, But Can&apos;t Explain
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-2xl">
          When exhaustion makes speaking impossible, you do not need to compose a long message or defend your feelings. Tap a ready-made request, and we will format and dispatch it to your trusted person.
        </p>
      </div>

      {submittedRequest ? (
        /* Confirmation & Simulated Phone Delivery Card */
        <div className="p-6 sm:p-8 rounded-3xl bg-white border border-rose-200 shadow-md space-y-6 animate-in zoom-in-95 duration-200">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900 font-display">
                Help Request Successfully Dispatched
              </h2>
              <p className="text-xs text-slate-500">
                Simulated delivery sent to <strong>{submittedRequest.recipientName} ({submittedRequest.recipientRelationship})</strong> at {submittedRequest.recipientPhone}
              </p>
            </div>
          </div>

          {/* Simulated WhatsApp / SMS Phone Notification View */}
          <div className="p-5 rounded-2xl bg-[#ECE5DD] border border-amber-200/80 text-slate-900 space-y-3 font-sans">
            <div className="flex items-center justify-between text-[11px] text-slate-600 border-b border-black/10 pb-2">
              <span className="flex items-center gap-1.5 font-semibold text-emerald-800">
                <Smartphone className="w-3.5 h-3.5" />
                Preview: What {submittedRequest.recipientName} Receives on Their Phone
              </span>
              <span className="text-[10px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full font-mono">
                Delivered
              </span>
            </div>

            {/* Bubble */}
            <div className="bg-white p-4 rounded-2xl rounded-tl-xs shadow-xs text-xs space-y-2 border border-black/5">
              <div className="text-[11px] text-rose-700 font-bold uppercase tracking-wider">
                MAA-PAUSE Gentle Support Alert
              </div>
              <p className="whitespace-pre-wrap leading-relaxed text-slate-800">
                {submittedRequest.message}
              </p>

              {submittedRequest.requiresSilence && (
                <div className="p-2 rounded-xl bg-purple-50 text-[11px] text-purple-800 font-medium">
                  💜 Gentle Note: She asked for quiet presence. Please do not call or ask multiple questions right now—simply be in the room or take the baby.
                </div>
              )}

              {submittedRequest.shareMoodTrend && (
                <div className="p-2 rounded-xl bg-rose-50 text-[11px] text-rose-800">
                  📊 Included context: Recent 3-day sleep average was 4.2 hours with moderate-to-high emotional strain.
                </div>
              )}

              <div className="text-[10px] text-slate-400 text-right font-mono">
                {submittedRequest.timestamp} · Delivered ✓✓
              </div>
            </div>
          </div>

          {/* Switch to see Partner view */}
          <div className="p-4 rounded-2xl bg-indigo-50 border border-indigo-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="text-xs font-bold text-indigo-900 block">
                Preview: See What Your Partner Sees
              </span>
              <span className="text-xs text-indigo-700">
                Check how this message appears on {submittedRequest.recipientName}&apos;s screen with caring advice.
              </span>
            </div>
            <button
              onClick={() => {
                setCurrentRole('family');
                setCurrentView('family-dashboard');
              }}
              className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs transition-colors shrink-0"
            >
              Open Partner Screen &rarr;
            </button>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              onClick={() => setSubmittedRequest(null)}
              className="px-4 py-2 text-xs font-medium text-slate-600 hover:text-slate-900"
            >
              Send Another Request
            </button>
            <button
              onClick={() => setCurrentView('dashboard')}
              className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs transition-colors"
            >
              Back to Dashboard
            </button>
          </div>
        </div>
      ) : (
        /* The Composing Form */
        <form onSubmit={handleSend} className="space-y-6">
          {/* Step 1: Select Ready-Made Help Request Template */}
          <div className="bg-white rounded-3xl border border-rose-100 p-6 space-y-4 shadow-xs">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-700">
                1. Choose What You Need Right Now
              </label>
              <span className="text-[11px] text-rose-600 font-medium">Ready-made requests</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {HELP_TEMPLATES.map((tmpl) => {
                const isSelected = selectedTemplateKey === tmpl.key;
                const isCrisis = tmpl.key === 'crisis_unsafe';
                return (
                  <div
                    key={tmpl.key}
                    onClick={() => setSelectedTemplateKey(tmpl.key)}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer space-y-2 ${
                      isSelected
                        ? isCrisis
                          ? 'bg-red-50 border-red-400 ring-2 ring-red-400 shadow-xs'
                          : 'bg-rose-50/70 border-rose-400 ring-2 ring-rose-400 shadow-xs'
                        : 'bg-white border-slate-200 hover:border-rose-200'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                        {tmpl.tag}
                      </span>
                      {isSelected && <CheckCircle2 className="w-4 h-4 text-rose-600" />}
                    </div>
                    <h3 className="font-bold text-slate-900 text-sm">{tmpl.title}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                      &ldquo;{tmpl.shortSnippet}&rdquo;
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Step 2: Choose Trusted Contact */}
          <div className="bg-white rounded-3xl border border-rose-100 p-6 space-y-4 shadow-xs">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-700">
                2. Select Trusted Contact
              </label>
              <button
                type="button"
                onClick={() => setCurrentView('family-support')}
                className="text-xs text-rose-600 hover:text-rose-700 font-semibold"
              >
                + Add or Manage Contacts
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {trustedContacts.map((contact) => {
                const isSelected = selectedContactId === contact.id;
                return (
                  <div
                    key={contact.id}
                    onClick={() => setSelectedContactId(contact.id)}
                    className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center gap-3 ${
                      isSelected
                        ? 'bg-rose-50/70 border-rose-400 ring-2 ring-rose-400'
                        : 'bg-white border-slate-200 hover:border-rose-200'
                    }`}
                  >
                    <div className="w-9 h-9 rounded-xl bg-slate-100 flex items-center justify-center font-bold text-xs text-slate-700 shrink-0">
                      {contact.name.charAt(0)}
                    </div>
                    <div className="min-w-0">
                      <div className="font-bold text-xs text-slate-900 truncate">
                        {contact.name}
                      </div>
                      <div className="text-[11px] text-slate-500 truncate">
                        {contact.relationship} · {contact.phone}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Step 3: Optional Personal Additions & Sharing Preferences */}
          <div className="bg-white rounded-3xl border border-rose-100 p-6 space-y-5 shadow-xs">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-700 block">
              3. Message Preview &amp; Privacy Preferences
            </label>

            {/* Editable full message preview */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-800 leading-relaxed font-sans">
              <div className="text-[10px] uppercase font-bold text-slate-400 mb-1">
                Composed Message to {selectedContact?.name}:
              </div>
              <p className="whitespace-pre-wrap">{selectedTemplate.fullMessage}</p>
            </div>

            {/* Optional note */}
            <div className="space-y-1">
              <label className="block text-xs font-medium text-slate-700">
                Optional custom note (leave empty if you have no energy to write):
              </label>
              <textarea
                rows={2}
                value={customNote}
                onChange={(e) => setCustomNote(e.target.value)}
                placeholder="e.g. Please bring me water and don't ask why I'm crying..."
                className="w-full px-4 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-rose-400"
              />
            </div>

            {/* Privacy toggles */}
            <div className="space-y-2.5 pt-2 border-t border-slate-100">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={shareMoodTrend}
                  onChange={(e) => setShareMoodTrend(e.target.checked)}
                  className="w-4 h-4 accent-rose-500 rounded"
                />
                <span className="text-xs text-slate-700">
                  Include 3-day sleep and mood summary (Helps partner understand context)
                </span>
              </label>

              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={requiresSilence}
                  onChange={(e) => setRequiresSilence(e.target.checked)}
                  className="w-4 h-4 accent-purple-500 rounded"
                />
                <span className="text-xs text-slate-700">
                  Explicitly request quiet presence (&quot;Please do not call, just come be in the room&quot;)
                </span>
              </label>
            </div>
          </div>

          {/* Submit Action */}
          <button
            type="submit"
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-rose-500 via-pink-600 to-rose-600 hover:from-rose-600 hover:to-pink-700 text-white font-bold text-sm sm:text-base shadow-lg shadow-rose-500/20 active:scale-98 transition-all flex items-center justify-center gap-2"
          >
            <Send className="w-5 h-5" />
            Send Silent Help Request to {selectedContact?.name}
          </button>
        </form>
      )}

      {/* Previous sent requests log */}
      {helpRequests.length > 0 && (
        <div className="bg-white rounded-3xl border border-rose-100 p-6 space-y-4 shadow-xs">
          <h3 className="font-bold text-slate-900 text-base font-display">
            Previous Help Requests
          </h3>
          <div className="space-y-2.5">
            {helpRequests.map((req) => (
              <div
                key={req.id}
                className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div>
                  <div className="flex items-center gap-2 font-bold text-slate-900">
                    <span>To: {req.recipientName} ({req.recipientRelationship})</span>
                    <span className="text-[10px] text-slate-400 font-mono font-normal">
                      {req.timestamp}
                    </span>
                  </div>
                  <p className="text-slate-600 mt-1 line-clamp-1 italic">
                    &ldquo;{req.message}&rdquo;
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider ${
                      req.status === 'acknowledged' || req.status === 'in_action'
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {req.status === 'acknowledged'
                      ? 'Acknowledged by Partner'
                      : req.status === 'in_action'
                      ? 'Help in Progress'
                      : 'Delivered'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
