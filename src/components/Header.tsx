import React, { useState } from 'react';
import { useApp, ActiveView } from '../context/AppContext';
import { ShieldAlert, Menu, X, Heart, Lock, UserCircle, LogOut, LogIn } from 'lucide-react';

export const Header: React.FC = () => {
  const {
    currentView,
    setCurrentView,
    openCrisisModal,
    currentRole,
    motherProfile,
    isLoggedIn,
    logout,
  } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { id: ActiveView; label: string }[] = !isLoggedIn
    ? [
        { id: 'landing', label: 'About MAA-PAUSE' },
        { id: 'onboarding', label: 'Sign In / Register' },
      ]
    : currentRole === 'family'
    ? [
        { id: 'family-dashboard', label: 'Family Hub' },
        { id: 'need-help', label: 'Help Requests' },
        { id: 'doctor-directory', label: 'Specialists' },
        { id: 'care-plan', label: 'Care Guidelines' },
      ]
    : [
        { id: 'dashboard', label: 'Dashboard' },
        { id: 'chat', label: 'MAA Companion' },
        { id: 'need-help', label: 'I Need Help' },
        { id: 'history', label: 'Wellness Trends' },
        { id: 'doctor-directory', label: 'Specialists' },
        { id: 'care-plan', label: 'Care Plan' },
      ];

  const handleNavClick = (view: ActiveView) => {
    setCurrentView(view);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-rose-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-6 md:gap-8">
        {/* Zone 1: Single text element brand wordmark */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => handleNavClick(isLoggedIn ? 'dashboard' : 'landing')}
            className="flex items-center gap-2 text-left group"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-rose-400 via-pink-400 to-teal-400 p-0.5 shadow-xs group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-white rounded-[10px] flex items-center justify-center">
                <Heart className="w-5 h-5 text-rose-500 fill-rose-100" />
              </div>
            </div>
            <div>
              <span className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap font-display block">
                MAA-PAUSE
              </span>
              <span className="text-[10px] text-rose-600 font-medium tracking-tight -mt-1 hidden sm:block">
                Silent Postpartum Support
              </span>
            </div>
          </button>
        </div>

        {/* Zone 2: 4–5 clean single-line text navigation links */}
        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600">
          {navItems.map((item) => {
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`transition-colors whitespace-nowrap shrink-0 pb-0.5 relative ${
                  isActive
                    ? 'text-rose-600 font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-rose-500'
                    : 'hover:text-slate-900'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          {isLoggedIn ? (
            <>
              {/* Privacy button */}
              <button
                onClick={() => handleNavClick('privacy')}
                className={`p-2 rounded-xl border transition-colors hidden sm:flex items-center gap-1.5 text-xs font-medium ${
                  currentView === 'privacy'
                    ? 'bg-rose-50 border-rose-200 text-rose-700'
                    : 'border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
                title="Privacy and Consent Settings"
              >
                <Lock className="w-3.5 h-3.5" />
                <span className="hidden md:inline">Privacy</span>
              </button>

              {/* Role badge */}
              <div className="hidden sm:flex items-center gap-1 text-xs text-slate-500 bg-slate-100 px-2.5 py-1 rounded-lg">
                <UserCircle className="w-3.5 h-3.5 text-slate-600" />
                <span className="capitalize font-medium text-slate-700">{currentRole}</span>
              </div>

              {/* Logout button */}
              <button
                onClick={logout}
                className="p-1.5 sm:px-2.5 sm:py-1.5 rounded-xl border border-slate-200 text-slate-500 hover:text-rose-600 hover:bg-rose-50 hover:border-rose-200 text-xs font-medium transition-colors flex items-center gap-1"
                title="Log out or switch user"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </>
          ) : (
            <button
              onClick={() => handleNavClick('onboarding')}
              className="px-3.5 py-1.5 sm:px-4 sm:py-2 text-xs font-semibold text-rose-600 bg-rose-50 hover:bg-rose-100 border border-rose-200 rounded-xl transition-colors flex items-center gap-1.5 shadow-2xs"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>Login / Start</span>
            </button>
          )}

          {/* Urgent Support / Emergency CTA */}
          <button
            onClick={openCrisisModal}
            className="px-3 py-1.5 sm:px-4 sm:py-2 text-xs font-semibold text-white bg-rose-600 hover:bg-rose-700 active:scale-95 rounded-xl shadow-xs transition-all flex items-center gap-1.5 whitespace-nowrap shrink-0"
            title="Immediate 24/7 Crisis & Emergency Assistance"
          >
            <ShieldAlert className="w-4 h-4 text-rose-200 shrink-0" />
            <span>Urgent Help</span>
          </button>

          {/* Mobile Menu Hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 lg:hidden"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-rose-100 px-4 py-3 space-y-2 animate-in slide-in-from-top-2 duration-150">
          <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider px-2 py-1">
            Navigation ({currentRole} mode)
          </div>
          <div className="grid grid-cols-2 gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`text-left px-3 py-2 rounded-xl text-sm font-medium transition-colors ${
                  currentView === item.id
                    ? 'bg-rose-50 text-rose-700 font-semibold'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
            <button
              onClick={() => handleNavClick('privacy')}
              className="text-xs text-slate-600 hover:text-slate-900 flex items-center gap-1.5 py-1 px-2"
            >
              <Lock className="w-3.5 h-3.5 text-slate-400" />
              Privacy & Consent Controls
            </button>
            <button
              onClick={() => handleNavClick('onboarding')}
              className="text-xs text-rose-600 hover:text-rose-700 font-medium py-1 px-2"
            >
              Switch Account / Role
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
