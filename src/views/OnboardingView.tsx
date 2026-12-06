import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { MotherProfile, UserRole } from '../types';
import {
  Heart,
  ShieldCheck,
  Check,
  ArrowRight,
  UserCheck,
  Stethoscope,
  Sparkles,
  Phone,
  KeyRound,
  Lock,
  User,
  Info,
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const OnboardingView: React.FC = () => {
  const { motherProfile, setMotherProfile, login, setCurrentView } = useApp();

  const [authMode, setAuthMode] = useState<'demo' | 'phone' | 'register'>('demo');
  const [selectedRole, setSelectedRole] = useState<UserRole>('mother');
  const [formData, setFormData] = useState<MotherProfile>({
    name: '',
    preferredName: '',
    stage: '6_to_12_weeks_postpartum',
    babyName: '',
    deliveryDate: '',
    preferredLanguage: 'English',
    hasGivenConsent: false,
    emergencyContact: {
      name: '',
      relationship: '',
      phone: '',
    },
  });
  const [agreeConsent, setAgreeConsent] = useState(false);

  // Phone OTP Simulation
  const [phoneNumber, setPhoneNumber] = useState('+91 98765 43210');
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState('1441');
  const [otpError, setOtpError] = useState('');

  // 1-Click Demo Logins
  const handleDemoLogin = (role: UserRole) => {
    try {
      confetti({
        particleCount: 50,
        spread: 60,
        colors: ['#F43F5E', '#EC4899', '#8B5CF6'],
      });
    } catch {}

    if (role === 'mother') {
      login('mother', {
        name: 'Pooja Sharma',
        preferredName: 'Pooja',
        stage: '6_to_12_weeks_postpartum',
        babyName: 'Aarav',
      });
    } else if (role === 'family') {
      login('family');
    } else {
      login('doctor');
    }
  };

  const handlePhoneSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!otpSent) {
      setOtpSent(true);
      return;
    }
    if (otpCode.length < 4) {
      setOtpError('Please enter a 4-digit code (e.g. 1441)');
      return;
    }
    setOtpError('');
    try {
      confetti({ particleCount: 40, spread: 50 });
    } catch {}
    login(selectedRole, {
      name: selectedRole === 'mother' ? 'Pooja Sharma' : 'Rohan Sharma',
      emergencyContact: {
        name: 'Rohan Sharma',
        relationship: 'Husband',
        phone: phoneNumber,
      },
    });
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreeConsent) return;

    try {
      confetti({ particleCount: 50, spread: 60 });
    } catch {}

    setMotherProfile({
      ...formData,
      hasGivenConsent: agreeConsent,
    });
    login(selectedRole, formData);
  };

  return (
    <div className="max-w-2xl mx-auto py-6 sm:py-8 space-y-8 pb-24">
      {/* Brand Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold shadow-xs">
          <Sparkles className="w-3.5 h-3.5 text-rose-500" />
          <span>Safe &amp; Caring Space for Mothers</span>
        </div>

        <div className="w-14 h-14 rounded-3xl bg-gradient-to-tr from-rose-400 via-pink-400 to-purple-500 text-white mx-auto flex items-center justify-center shadow-md shadow-rose-500/20">
          <Heart className="w-7 h-7 fill-white" />
        </div>

        <h1 className="text-3xl font-bold tracking-tight text-slate-900 font-display">
          Welcome to MAA-PAUSE
        </h1>
        <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
          &ldquo;When a Mother Cannot Explain, Help Her Be Heard.&rdquo;<br />
          <span className="text-rose-600 font-medium">Choose an option below to start your support companion.</span>
        </p>
      </div>

      {/* Main Card with Auth Tabs */}
      <div className="bg-white rounded-3xl border border-rose-100 shadow-md p-6 sm:p-8 space-y-6">
        {/* Method Switcher Tabs */}
        <div className="bg-slate-100 p-1.5 rounded-2xl grid grid-cols-3 gap-1 text-xs font-medium">
          <button
            onClick={() => setAuthMode('demo')}
            className={`py-2 rounded-xl transition-all ${
              authMode === 'demo'
                ? 'bg-white text-slate-900 font-bold shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            1-Click Demo
          </button>
          <button
            onClick={() => setAuthMode('phone')}
            className={`py-2 rounded-xl transition-all ${
              authMode === 'phone'
                ? 'bg-white text-slate-900 font-bold shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Phone / OTP
          </button>
          <button
            onClick={() => setAuthMode('register')}
            className={`py-2 rounded-xl transition-all ${
              authMode === 'register'
                ? 'bg-white text-slate-900 font-bold shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            New Registration
          </button>
        </div>

        {/* TAB 1: 1-CLICK DEMO LOGIN (Quick start for testing) */}
        {authMode === 'demo' && (
          <div className="space-y-4">
            <div className="space-y-1">
              <h2 className="text-base font-bold text-slate-900">
                Choose a Demo Account to Start Immediately
              </h2>
              <p className="text-xs text-slate-500">
                No passwords required. Tap any persona below to launch the app directly into that role:
              </p>
            </div>

            <div className="space-y-3">
              {/* Mother Persona */}
              <button
                onClick={() => handleDemoLogin('mother')}
                className="w-full p-4 rounded-2xl border-2 border-rose-200 bg-rose-50/40 hover:bg-rose-50 hover:border-rose-400 text-left transition-all flex items-center justify-between group shadow-xs active:scale-98"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-2xl bg-rose-500 text-white flex items-center justify-center font-bold text-sm shadow-xs group-hover:scale-105 transition-transform">
                    <Heart className="w-6 h-6 fill-rose-100" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-900 text-sm">Pooja Sharma</span>
                      <span className="text-[10px] bg-rose-200 text-rose-800 px-2 py-0.5 rounded-full font-bold">
                        Mother
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 mt-0.5">
                      6 weeks postpartum with Baby Aarav · Full Mother Dashboard &amp; AI
                    </p>
                  </div>
                </div>
                <div className="px-3.5 py-1.5 rounded-xl bg-rose-600 text-white text-xs font-semibold flex items-center gap-1 group-hover:bg-rose-700 transition-colors shadow-xs">
                  <span>Start as Mother</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </button>

              {/* Partner / Family Persona */}
              <button
                onClick={() => handleDemoLogin('family')}
                className="w-full p-4 rounded-2xl border-2 border-purple-200 bg-purple-50/40 hover:bg-purple-50 hover:border-purple-400 text-left transition-all flex items-center justify-between group shadow-xs active:scale-98"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-2xl bg-purple-600 text-white flex items-center justify-center font-bold text-sm shadow-xs group-hover:scale-105 transition-transform">
                    <UserCheck className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-900 text-sm">Rohan Sharma</span>
                      <span className="text-[10px] bg-purple-200 text-purple-800 px-2 py-0.5 rounded-full font-bold">
                        Partner
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Husband &amp; support partner · View alerts &amp; partner empathy hub
                    </p>
                  </div>
                </div>
                <div className="px-3.5 py-1.5 rounded-xl bg-purple-600 text-white text-xs font-semibold flex items-center gap-1 group-hover:bg-purple-700 transition-colors shadow-xs">
                  <span>Start as Partner</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </button>

              {/* Doctor Persona */}
              <button
                onClick={() => handleDemoLogin('doctor')}
                className="w-full p-4 rounded-2xl border-2 border-teal-200 bg-teal-50/40 hover:bg-teal-50 hover:border-teal-400 text-left transition-all flex items-center justify-between group shadow-xs active:scale-98"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-2xl bg-teal-600 text-white flex items-center justify-center font-bold text-sm shadow-xs group-hover:scale-105 transition-transform">
                    <Stethoscope className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-900 text-sm">Dr. Jack Moore</span>
                      <span className="text-[10px] bg-teal-200 text-teal-800 px-2 py-0.5 rounded-full font-bold">
                        Specialist
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Perinatal Psychiatrist · Consultations &amp; clinical directory
                    </p>
                  </div>
                </div>
                <div className="px-3.5 py-1.5 rounded-xl bg-teal-600 text-white text-xs font-semibold flex items-center gap-1 group-hover:bg-teal-700 transition-colors shadow-xs">
                  <span>Start as Doctor</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </button>
            </div>
          </div>
        )}

        {/* TAB 2: PHONE / OTP LOGIN */}
        {authMode === 'phone' && (
          <form onSubmit={handlePhoneSubmit} className="space-y-5">
            <div className="space-y-1">
              <h2 className="text-base font-bold text-slate-900">
                Sign In with Mobile OTP
              </h2>
              <p className="text-xs text-slate-500">
                Safe, password-less login designed for quick access during busy nursing hours.
              </p>
            </div>

            {/* Role picker */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-700">
                Select Your Role
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(['mother', 'family', 'doctor'] as UserRole[]).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setSelectedRole(r)}
                    className={`py-2 rounded-xl border text-xs capitalize transition-all ${
                      selectedRole === r
                        ? 'bg-rose-50 border-rose-400 text-rose-900 font-bold ring-1 ring-rose-400'
                        : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Mobile Number
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="tel"
                  required
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-rose-400 bg-white"
                />
              </div>
            </div>

            {otpSent && (
              <div className="p-4 rounded-2xl bg-rose-50/60 border border-rose-200 space-y-2 animate-in fade-in duration-200">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-rose-900">
                    Enter 4-Digit Security Code
                  </label>
                  <span className="text-[11px] text-rose-600 font-mono">Demo OTP: 1441</span>
                </div>
                <input
                  type="text"
                  maxLength={4}
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value)}
                  placeholder="1441"
                  className="w-full px-4 py-2.5 rounded-xl border border-rose-300 text-center tracking-widest font-mono text-lg font-bold bg-white focus:outline-none focus:ring-2 focus:ring-rose-500"
                />
                {otpError && <p className="text-xs text-red-600">{otpError}</p>}
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white font-bold text-sm shadow-md shadow-rose-500/20 active:scale-98 transition-all flex items-center justify-center gap-2"
            >
              {otpSent ? (
                <>
                  Verify OTP &amp; Start Dashboard
                  <ArrowRight className="w-4 h-4" />
                </>
              ) : (
                'Send Verification Code'
              )}
            </button>
          </form>
        )}

        {/* TAB 3: NEW MOTHER REGISTRATION & ONBOARDING */}
        {authMode === 'register' && (
          <form onSubmit={handleRegisterSubmit} className="space-y-5">
            <div className="space-y-1">
              <h2 className="text-base font-bold text-slate-900">
                New Mother Profile Registration
              </h2>
              <p className="text-xs text-slate-500">
                We only ask for what is needed to support your well-being.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Your Name or Preferred Name
                </label>
                <input
                  type="text"
                  required
                  value={formData.preferredName || formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value, preferredName: e.target.value })
                  }
                  placeholder="e.g. Pooja"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-rose-400 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Preferred Language
                </label>
                <select
                  value={formData.preferredLanguage}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      preferredLanguage: e.target.value as MotherProfile['preferredLanguage'],
                    })
                  }
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-rose-400 text-sm bg-white"
                >
                  <option value="English">English</option>
                  <option value="Hinglish">Hinglish (Hindi + English)</option>
                  <option value="Hindi">Hindi</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Postpartum or Pregnancy Stage
              </label>
              <select
                value={formData.stage}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    stage: e.target.value as MotherProfile['stage'],
                  })
                }
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-rose-400 text-sm bg-white"
              >
                <option value="0_to_6_weeks_postpartum">Early Postpartum (0 to 6 Weeks)</option>
                <option value="6_to_12_weeks_postpartum">6 to 12 Weeks Postpartum</option>
                <option value="3_to_6_months_postpartum">3 to 6 Months Postpartum</option>
                <option value="first_trimester">First Trimester Pregnancy</option>
                <option value="second_trimester">Second Trimester Pregnancy</option>
                <option value="third_trimester">Third Trimester Pregnancy</option>
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Baby&apos;s Name (Optional)
                </label>
                <input
                  type="text"
                  value={formData.babyName || ''}
                  onChange={(e) => setFormData({ ...formData, babyName: e.target.value })}
                  placeholder="e.g. Aarav"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-rose-400 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Delivery Date (Optional)
                </label>
                <input
                  type="date"
                  value={formData.deliveryDate || ''}
                  onChange={(e) => setFormData({ ...formData, deliveryDate: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-rose-400 text-sm bg-white"
                />
              </div>
            </div>

            {/* Designated Emergency Contact */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-600 block">
                Designated Emergency Contact (Partner or Family)
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] font-medium text-slate-600 mb-1">Name</label>
                  <input
                    type="text"
                    required
                    value={formData.emergencyContact.name}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        emergencyContact: {
                          ...formData.emergencyContact,
                          name: e.target.value,
                        },
                      })
                    }
                    placeholder="e.g. Rohan Sharma"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs bg-white"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-slate-600 mb-1">Relationship</label>
                  <input
                    type="text"
                    required
                    value={formData.emergencyContact.relationship}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        emergencyContact: {
                          ...formData.emergencyContact,
                          relationship: e.target.value,
                        },
                      })
                    }
                    placeholder="e.g. Husband"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs bg-white"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-slate-600 mb-1">Phone</label>
                  <input
                    type="tel"
                    required
                    value={formData.emergencyContact.phone}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        emergencyContact: {
                          ...formData.emergencyContact,
                          phone: e.target.value,
                        },
                      })
                    }
                    placeholder="e.g. +91 98765 43210"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs bg-white"
                  />
                </div>
              </div>
            </div>

            {/* Consent Checkbox */}
            <div className="p-4 rounded-2xl bg-rose-50/50 border border-rose-100 flex items-start gap-3">
              <button
                type="button"
                onClick={() => setAgreeConsent(!agreeConsent)}
                className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                  agreeConsent
                    ? 'bg-rose-500 border-rose-500 text-white'
                    : 'bg-white border-slate-300'
                }`}
              >
                {agreeConsent && <Check className="w-3.5 h-3.5 stroke-[3]" />}
              </button>
              <div className="text-xs text-slate-600 leading-relaxed">
                <span className="font-semibold text-slate-900 block mb-0.5">
                  Explicit Privacy &amp; Support Consent
                </span>
                I consent to store my emotional check-in history securely in my browser. I understand MAA-PAUSE is an empathetic companion, not a clinical diagnostic tool.
              </div>
            </div>

            <button
              type="submit"
              disabled={!agreeConsent}
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white font-bold text-sm shadow-md shadow-rose-500/20 active:scale-98 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
            >
              Create Account &amp; Start
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        )}

        {/* Footer note */}
        <div className="pt-2 text-center border-t border-slate-100">
          <button
            onClick={() => setCurrentView('landing')}
            className="text-xs text-slate-500 hover:text-slate-800 transition-colors"
          >
            Learn more about how MAA-PAUSE helps mothers &rarr;
          </button>
        </div>
      </div>
    </div>
  );
};
