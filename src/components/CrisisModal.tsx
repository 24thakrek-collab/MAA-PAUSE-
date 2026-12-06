import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { CRISIS_HELPLINES } from '../data/mockData';
import { Phone, AlertTriangle, X, ShieldAlert, Heart, CheckCircle2 } from 'lucide-react';

export const CrisisModal: React.FC = () => {
  const { crisisModalOpen, closeCrisisModal, motherProfile, sendHelpRequest } = useApp();
  const [alertSent, setAlertSent] = useState(false);

  if (!crisisModalOpen) return null;

  const handleAlertEmergencyContact = () => {
    sendHelpRequest({
      templateKey: 'crisis_unsafe',
      message: `URGENT SAFETY ALERT: ${motherProfile.preferredName || motherProfile.name} is in severe emotional distress and requested immediate presence. Please call or be with her right now.`,
      recipientName: motherProfile.emergencyContact.name,
      recipientRelationship: motherProfile.emergencyContact.relationship,
      recipientPhone: motherProfile.emergencyContact.phone,
      shareMoodTrend: false,
      requiresSilence: false,
    });
    setAlertSent(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl border border-rose-200 overflow-hidden text-slate-800">
        {/* Header Banner */}
        <div className="bg-gradient-to-r from-rose-500 via-rose-600 to-pink-600 text-white p-6">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center shrink-0">
                <ShieldAlert className="w-7 h-7 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold font-display">Immediate Support & Safety</h3>
                <p className="text-rose-100 text-sm mt-0.5">
                  You are not alone. There is compassion, safety, and real help available right now.
                </p>
              </div>
            </div>
            <button
              onClick={closeCrisisModal}
              className="p-1.5 rounded-full text-white/80 hover:text-white hover:bg-white/20 transition-colors"
              aria-label="Close dialog"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
          {/* Empathetic Reassurance Note */}
          <div className="p-4 rounded-2xl bg-rose-50/80 border border-rose-100 flex items-start gap-3">
            <Heart className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
            <div className="text-sm text-rose-900">
              <p className="font-semibold">Maternal emotional exhaustion is real and treatable.</p>
              <p className="text-rose-700 mt-1">
                Having terrifying thoughts, feeling numb, or feeling unable to keep yourself safe is a medical emergency, not a failure. Please let human hands hold you right now.
              </p>
            </div>
          </div>

          {/* Primary Action: Immediate Emergency Contact Alert */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs uppercase tracking-wider font-semibold text-slate-500">Designated Emergency Contact</span>
                <h4 className="text-base font-bold text-slate-900">
                  {motherProfile.emergencyContact.name} ({motherProfile.emergencyContact.relationship})
                </h4>
                <p className="text-xs text-slate-600">{motherProfile.emergencyContact.phone}</p>
              </div>
              <a
                href={`tel:${motherProfile.emergencyContact.phone.replace(/\s+/g, '')}`}
                className="px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-medium text-xs flex items-center gap-2 shadow-sm transition-all shrink-0"
              >
                <Phone className="w-4 h-4" />
                Call Now
              </a>
            </div>

            {alertSent ? (
              <div className="flex items-center gap-2 p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-xs font-medium">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Simulated urgent alert dispatched to {motherProfile.emergencyContact.name}. They will be advised to be with you immediately.</span>
              </div>
            ) : (
              <button
                onClick={handleAlertEmergencyContact}
                className="w-full py-2.5 px-4 rounded-xl bg-white border border-rose-300 text-rose-700 hover:bg-rose-50 font-medium text-xs flex items-center justify-center gap-2 transition-colors shadow-sm"
              >
                <AlertTriangle className="w-4 h-4 text-rose-600" />
                Send Urgent &quot;Be With Me Now&quot; Alert to {motherProfile.emergencyContact.name}
              </button>
            )}
          </div>

          {/* 24/7 Professional Maternal Helplines */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Phone className="w-4 h-4 text-teal-600" />
              24/7 Dedicated Maternal & Crisis Helplines
            </h4>
            <div className="space-y-2">
              {CRISIS_HELPLINES.map((line, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-2xl bg-white border border-slate-200 hover:border-teal-300 transition-colors flex items-center justify-between gap-4"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-slate-900 text-sm">{line.name}</span>
                      <span className="text-[11px] text-teal-700 bg-teal-50 px-2 py-0.5 rounded-md font-medium">
                        {line.hours}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 mt-0.5 truncate">{line.desc}</p>
                    <p className="text-xs font-mono font-bold text-slate-900 mt-1">{line.number}</p>
                  </div>
                  <a
                    href={`tel:${line.number.split('/')[0].trim().replace(/[^0-9+]/g, '')}`}
                    className="px-3.5 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-medium shrink-0 flex items-center gap-1.5 shadow-sm"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    Call
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Safety & Consent Transparency Box */}
          <div className="p-3.5 rounded-xl bg-amber-50/70 border border-amber-200/70 text-amber-900 text-xs space-y-1">
            <p className="font-semibold">Privacy & Transparency Notice:</p>
            <p className="text-amber-800 leading-relaxed">
              MAA-PAUSE never automatically broadcasts private chat transcripts or complete mood histories to family members without your explicit consent. In this emergency flow, only your urgent presence request is transmitted so you receive immediate physical human support.
            </p>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
          <span className="text-xs text-slate-500">Free, confidential & non-judgmental</span>
          <button
            onClick={closeCrisisModal}
            className="px-4 py-2 text-xs font-medium text-slate-600 hover:text-slate-900 rounded-lg transition-colors"
          >
            I Feel Safe For Now
          </button>
        </div>
      </div>
    </div>
  );
};
