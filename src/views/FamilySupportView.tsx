import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { TrustedContact } from '../types';
import {
  Users,
  UserPlus,
  ShieldCheck,
  Check,
  Smartphone,
  Copy,
  Lock,
  ArrowRight,
  Heart,
  CheckCircle2,
} from 'lucide-react';

export const FamilySupportView: React.FC = () => {
  const { trustedContacts, updateContact, addContact, setCurrentRole, setCurrentView, motherProfile } = useApp();

  const [showAddModal, setShowAddModal] = useState(false);
  const [newName, setNewName] = useState('');
  const [newRel, setNewRel] = useState('Partner');
  const [newPhone, setNewPhone] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newPhone.trim()) return;

    addContact({
      name: newName.trim(),
      relationship: newRel,
      phone: newPhone.trim(),
      canViewMoodSummary: false,
      canViewSleepAlerts: false,
      isEmergencyContact: false,
    });

    setNewName('');
    setNewPhone('');
    setShowAddModal(false);
  };

  const handleCopyInviteLink = (contact: TrustedContact) => {
    navigator.clipboard?.writeText(
      `https://maa-pause.app/invite?code=MAA-${contact.id.toUpperCase()}&from=${encodeURIComponent(
        motherProfile.name
      )}`
    );
    setCopiedId(contact.id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 pb-24">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-100 text-purple-800 text-xs font-semibold mb-2">
            <Users className="w-3.5 h-3.5 text-purple-600" />
            <span>Trusted Family Support Network</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 font-display">
            Family Support &amp; Sharing Circles
          </h1>
          <p className="text-xs sm:text-sm text-slate-600">
            Invite loved ones into your support circle. You maintain total control over what each person can see.
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-semibold text-xs transition-colors self-start sm:self-auto flex items-center gap-1.5 shadow-xs"
        >
          <UserPlus className="w-4 h-4" />
          Invite Trusted Person
        </button>
      </div>

      {/* Partner Screen Preview */}
      <div className="p-5 rounded-3xl bg-indigo-50 border border-indigo-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="text-xs font-bold uppercase tracking-wider text-indigo-900">
            Preview: What Your Family Sees
          </div>
          <p className="text-xs text-indigo-700 leading-relaxed">
            Want to see how this looks to your partner? Tap here to view their helpful screen with tips on how to support you kindly.
          </p>
        </div>
        <button
          onClick={() => {
            setCurrentRole('family');
            setCurrentView('family-dashboard');
          }}
          className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs shrink-0 flex items-center gap-1.5 transition-colors shadow-xs"
        >
          View as Partner
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Contacts List & Granular Permission Toggles */}
      <div className="bg-white rounded-3xl border border-rose-100 p-6 sm:p-7 space-y-6 shadow-xs">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900 font-display">
            Your Trusted Circle ({trustedContacts.length})
          </h2>
          <span className="text-xs text-slate-500">
            Default sharing is always OFF
          </span>
        </div>

        <div className="space-y-4">
          {trustedContacts.map((contact) => (
            <div
              key={contact.id}
              className="p-5 rounded-2xl border border-slate-200 hover:border-purple-200 transition-colors space-y-4 bg-slate-50/50"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-purple-400 to-indigo-500 text-white flex items-center justify-center font-bold text-base shadow-xs">
                    {contact.name.charAt(0)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-900 text-sm">{contact.name}</span>
                      <span className="text-[11px] font-medium text-slate-600 bg-white border border-slate-200 px-2 py-0.5 rounded-md">
                        {contact.relationship}
                      </span>
                      {contact.isEmergencyContact && (
                        <span className="text-[10px] font-bold text-rose-700 bg-rose-50 border border-rose-200 px-2 py-0.5 rounded-full">
                          Primary Emergency Contact
                        </span>
                      )}
                    </div>
                    <span className="text-xs text-slate-500 font-mono">{contact.phone}</span>
                  </div>
                </div>

                {/* Status & Invite link */}
                <div className="flex items-center gap-2">
                  <span
                    className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full uppercase tracking-wider ${
                      contact.status === 'active'
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {contact.status === 'active' ? 'Circle Active' : 'Invite Pending'}
                  </span>
                  <button
                    onClick={() => handleCopyInviteLink(contact)}
                    className="p-2 rounded-xl bg-white border border-slate-200 text-slate-600 hover:text-slate-900 text-xs flex items-center gap-1 transition-colors"
                    title="Copy unique family invite link"
                  >
                    {copiedId === contact.id ? (
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    <span className="text-[11px]">
                      {copiedId === contact.id ? 'Copied' : 'Invite Link'}
                    </span>
                  </button>
                </div>
              </div>

              {/* Granular Permission Toggles */}
              <div className="p-3.5 rounded-xl bg-white border border-slate-200/80 space-y-2 text-xs">
                <div className="font-semibold text-slate-700 text-[11px] uppercase tracking-wider">
                  What can {contact.name} see?
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <label className="flex items-center gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={contact.canViewMoodSummary}
                      onChange={(e) =>
                        updateContact(contact.id, { canViewMoodSummary: e.target.checked })
                      }
                      className="w-4 h-4 accent-purple-600 rounded"
                    />
                    <span className="text-slate-700">
                      View general 7-day mood summary
                    </span>
                  </label>

                  <label className="flex items-center gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={contact.canViewSleepAlerts}
                      onChange={(e) =>
                        updateContact(contact.id, { canViewSleepAlerts: e.target.checked })
                      }
                      className="w-4 h-4 accent-purple-600 rounded"
                    />
                    <span className="text-slate-700">
                      Receive low-sleep exhaustion alerts
                    </span>
                  </label>
                </div>

                <div className="text-[11px] text-slate-400 italic pt-1 border-t border-slate-100">
                  Note: Private chat conversations with MAA Companion are <em>never</em> shared with any contact.
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add Contact Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in duration-150">
          <div className="w-full max-w-md bg-white rounded-3xl p-6 shadow-2xl border border-purple-100 space-y-4">
            <h3 className="text-lg font-bold text-slate-900 font-display">
              Invite a Trusted Family Member
            </h3>
            <p className="text-xs text-slate-600">
              They will receive a private invitation code and access only what you explicitly approve.
            </p>

            <form onSubmit={handleAddSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Their Name
                </label>
                <input
                  type="text"
                  required
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="e.g. Rohan or Mom"
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-purple-400"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Relationship
                </label>
                <select
                  value={newRel}
                  onChange={(e) => setNewRel(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs bg-white focus:outline-none focus:ring-2 focus:ring-purple-400"
                >
                  <option value="Husband / Partner">Husband / Partner</option>
                  <option value="Mother">Mother</option>
                  <option value="Father">Father</option>
                  <option value="Sister">Sister</option>
                  <option value="Brother">Brother</option>
                  <option value="Close Friend">Close Friend</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Phone Number
                </label>
                <input
                  type="tel"
                  required
                  value={newPhone}
                  onChange={(e) => setNewPhone(e.target.value)}
                  placeholder="e.g. +91 98765 43210"
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-purple-400"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 text-xs font-medium text-slate-600 hover:text-slate-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-semibold text-xs transition-colors"
                >
                  Send Invitation
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
