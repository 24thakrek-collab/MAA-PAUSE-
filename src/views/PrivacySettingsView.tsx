import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Lock,
  ShieldCheck,
  Download,
  Trash2,
  AlertTriangle,
  CheckCircle2,
  Heart,
  Phone,
  EyeOff,
  UserCheck,
} from 'lucide-react';

export const PrivacySettingsView: React.FC = () => {
  const {
    motherProfile,
    setMotherProfile,
    moodHistory,
    helpRequests,
    trustedContacts,
    resetAllData,
    openCrisisModal,
  } = useApp();

  const [shareGeneralMood, setShareGeneralMood] = useState(false);
  const [shareSleepAlerts, setShareSleepAlerts] = useState(false);
  const [shareDoctorNotes, setShareDoctorNotes] = useState(false);
  const [dataExported, setDataExported] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const handleExportData = () => {
    const backupData = {
      profile: motherProfile,
      moodHistory,
      helpRequests,
      trustedContacts,
      exportTimestamp: new Date().toISOString(),
      platform: 'MAA-PAUSE Maternal Mental Health & Emotional Support System',
    };

    const blob = new Blob([JSON.stringify(backupData, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `maa-pause-private-health-record-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);

    setDataExported(true);
    setTimeout(() => setDataExported(false), 3000);
  };

  const handleClearAll = () => {
    resetAllData();
    setConfirmReset(false);
    window.location.reload();
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 pb-24">
      {/* Header */}
      <div className="space-y-1">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-800 text-xs font-semibold mb-1">
          <Lock className="w-3.5 h-3.5 text-slate-600" />
          <span>Your Privacy &amp; Total Control</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 font-display">
          Privacy &amp; Safety Settings
        </h1>
        <p className="text-xs sm:text-sm text-slate-600">
          Your personal thoughts and feelings belong to you. Nothing is shared with anyone unless you explicitly choose to share it.
        </p>
      </div>

      {/* Core Privacy Guarantees */}
      <div className="p-6 rounded-3xl bg-white border border-rose-100 shadow-xs space-y-4">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-teal-600" />
          <h2 className="text-lg font-bold text-slate-900 font-display">
            The MAA-PAUSE Privacy Contract
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1">
            <div className="flex items-center gap-1.5 font-bold text-xs text-slate-800">
              <EyeOff className="w-3.5 h-3.5 text-rose-500" />
              Chat Privacy
            </div>
            <p className="text-[11px] text-slate-600 leading-relaxed">
              MAA Companion chat transcripts are private on your device. Family members cannot view your chats.
            </p>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1">
            <div className="flex items-center gap-1.5 font-bold text-xs text-slate-800">
              <Lock className="w-3.5 h-3.5 text-purple-600" />
              Zero Third-Party Ads
            </div>
            <p className="text-[11px] text-slate-600 leading-relaxed">
              No advertising trackers, data brokers, or commercial profiling of maternal vulnerabilities.
            </p>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1">
            <div className="flex items-center gap-1.5 font-bold text-xs text-slate-800">
              <UserCheck className="w-3.5 h-3.5 text-teal-600" />
              Instant Revocation
            </div>
            <p className="text-[11px] text-slate-600 leading-relaxed">
              You can withdraw family visibility or reset your local history with a single tap at any time.
            </p>
          </div>
        </div>
      </div>

      {/* Sharing Preferences Toggles */}
      <div className="bg-white rounded-3xl border border-rose-100 p-6 sm:p-7 space-y-5 shadow-xs">
        <h3 className="font-bold text-slate-900 text-base font-display">
          Granular Family &amp; Clinical Sharing Preferences
        </h3>

        <div className="space-y-4">
          {/* Toggle 1 */}
          <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-50/70 border border-slate-200 gap-4">
            <div>
              <span className="font-bold text-xs text-slate-900 block">
                Allow Family to View Weekly Mood Score
              </span>
              <p className="text-[11px] text-slate-500 mt-0.5">
                Displays general 7-day emotional score (e.g. &ldquo;Vulnerable &amp; Tired&rdquo;) on partner dashboard without journal notes.
              </p>
            </div>
            <button
              onClick={() => setShareGeneralMood(!shareGeneralMood)}
              className={`w-12 h-6 rounded-full transition-colors relative shrink-0 ${
                shareGeneralMood ? 'bg-rose-500' : 'bg-slate-300'
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full bg-white transition-transform transform ${
                  shareGeneralMood ? 'translate-x-6' : 'translate-x-1'
                } top-0.5 absolute`}
              />
            </button>
          </div>

          {/* Toggle 2 */}
          <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-50/70 border border-slate-200 gap-4">
            <div>
              <span className="font-bold text-xs text-slate-900 block">
                Automatic Low-Sleep Exhaustion Alerts
              </span>
              <p className="text-[11px] text-slate-500 mt-0.5">
                Notifies partner Rohan if your sleep drops below 4 hours for 2 consecutive nights so he can step in.
              </p>
            </div>
            <button
              onClick={() => setShareSleepAlerts(!shareSleepAlerts)}
              className={`w-12 h-6 rounded-full transition-colors relative shrink-0 ${
                shareSleepAlerts ? 'bg-purple-600' : 'bg-slate-300'
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full bg-white transition-transform transform ${
                  shareSleepAlerts ? 'translate-x-6' : 'translate-x-1'
                } top-0.5 absolute`}
              />
            </button>
          </div>

          {/* Toggle 3 */}
          <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-50/70 border border-slate-200 gap-4">
            <div>
              <span className="font-bold text-xs text-slate-900 block">
                Share Trend Summary with Booked Specialists
              </span>
              <p className="text-[11px] text-slate-500 mt-0.5">
                Attaches 7-day sleep and stress trajectory when booking appointments to save repeating your story.
              </p>
            </div>
            <button
              onClick={() => setShareDoctorNotes(!shareDoctorNotes)}
              className={`w-12 h-6 rounded-full transition-colors relative shrink-0 ${
                shareDoctorNotes ? 'bg-teal-600' : 'bg-slate-300'
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full bg-white transition-transform transform ${
                  shareDoctorNotes ? 'translate-x-6' : 'translate-x-1'
                } top-0.5 absolute`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Emergency Contact Preferences */}
      <div className="bg-white rounded-3xl border border-rose-100 p-6 sm:p-7 space-y-4 shadow-xs">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-slate-900 text-base font-display">
            Emergency Contact Configuration
          </h3>
          <button
            onClick={openCrisisModal}
            className="text-xs text-rose-600 font-semibold hover:underline"
          >
            Test Crisis Screen
          </button>
        </div>

        <div className="p-4 rounded-2xl bg-rose-50/60 border border-rose-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="text-[11px] uppercase tracking-wider font-bold text-rose-700">
              Primary Designated Contact
            </span>
            <div className="font-bold text-slate-900 text-sm mt-0.5">
              {motherProfile.emergencyContact.name} ({motherProfile.emergencyContact.relationship})
            </div>
            <div className="text-xs text-slate-600">{motherProfile.emergencyContact.phone}</div>
          </div>
          <a
            href={`tel:${motherProfile.emergencyContact.phone.replace(/\s+/g, '')}`}
            className="px-3.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-semibold text-xs flex items-center gap-1.5 self-start sm:self-auto transition-colors"
          >
            <Phone className="w-3.5 h-3.5" />
            Quick Call
          </a>
        </div>
      </div>

      {/* Data Sovereignty: Export & Reset */}
      <div className="bg-white rounded-3xl border border-rose-100 p-6 sm:p-7 space-y-4 shadow-xs">
        <h3 className="font-bold text-slate-900 text-base font-display">
          Data Sovereignty &amp; Local Storage
        </h3>
        <p className="text-xs text-slate-600 leading-relaxed">
          You have full ownership of your data. You can download a complete JSON archive of your check-ins and appointments or erase all local device state.
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            onClick={handleExportData}
            className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-xs"
          >
            <Download className="w-4 h-4" />
            Export My Health Record (JSON)
          </button>

          {confirmReset ? (
            <div className="flex items-center gap-2">
              <button
                onClick={handleClearAll}
                className="px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
                Confirm Erase Everything
              </button>
              <button
                onClick={() => setConfirmReset(false)}
                className="px-3 py-2 text-xs text-slate-600 hover:text-slate-800"
              >
                Cancel
              </button>
            </div>
          ) : (
            <button
              onClick={() => setConfirmReset(true)}
              className="px-4 py-2.5 rounded-xl bg-white border border-rose-300 text-rose-700 text-xs font-semibold hover:bg-rose-50 transition-colors"
            >
              Reset All Local Demo Data
            </button>
          )}
        </div>

        {dataExported && (
          <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>Health record JSON downloaded to your computer.</span>
          </div>
        )}
      </div>
    </div>
  );
};
