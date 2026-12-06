import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { CrisisModal } from './components/CrisisModal';
import { LandingView } from './views/LandingView';
import { OnboardingView } from './views/OnboardingView';
import { MotherDashboardView } from './views/MotherDashboardView';
import { AICompanionView } from './views/AICompanionView';
import { DailyCheckinView } from './views/DailyCheckinView';
import { WellnessHistoryView } from './views/WellnessHistoryView';
import { NeedHelpView } from './views/NeedHelpView';
import { FamilySupportView } from './views/FamilySupportView';
import { FamilyDashboardView } from './views/FamilyDashboardView';
import { DoctorDirectoryView } from './views/DoctorDirectoryView';
import { CarePlanView } from './views/CarePlanView';
import { PrivacySettingsView } from './views/PrivacySettingsView';
import { Heart, ShieldCheck, Phone } from 'lucide-react';

const MainContent: React.FC = () => {
  const { currentView, setCurrentView, openCrisisModal, isLoggedIn } = useApp();

  const renderView = () => {
    // If not logged in, enforce Login / Authentication screen first unless viewing public landing overview
    if (!isLoggedIn) {
      if (currentView === 'landing') {
        return <LandingView />;
      }
      return <OnboardingView />;
    }

    switch (currentView) {
      case 'landing':
        return <LandingView />;
      case 'onboarding':
        return <OnboardingView />;
      case 'dashboard':
        return <MotherDashboardView />;
      case 'chat':
        return <AICompanionView />;
      case 'checkin':
        return <DailyCheckinView />;
      case 'history':
        return <WellnessHistoryView />;
      case 'need-help':
        return <NeedHelpView />;
      case 'family-support':
        return <FamilySupportView />;
      case 'family-dashboard':
        return <FamilyDashboardView />;
      case 'doctor-directory':
      case 'appointment':
        return <DoctorDirectoryView />;
      case 'care-plan':
        return <CarePlanView />;
      case 'privacy':
        return <PrivacySettingsView />;
      default:
        return <MotherDashboardView />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F8] text-slate-800">
      {/* Top Navigation Header */}
      <Header />

      {/* Main View Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8">
        {renderView()}
      </main>

      {/* Mobile Bottom Navigation */}
      <BottomNav />

      {/* Urgent Safety Helpline Modal */}
      <CrisisModal />

      {/* Simple, Caring Footer */}
      <footer className="border-t border-rose-100 bg-white py-8 px-4 text-xs text-slate-500 mt-12 mb-16 lg:mb-0">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-rose-100 flex items-center justify-center text-rose-600">
              <Heart className="w-3.5 h-3.5 fill-rose-300" />
            </div>
            <span className="font-bold text-slate-900 font-display">
              MAA-PAUSE
            </span>
            <span>·</span>
            <span>Gentle Maternal &amp; Family Emotional Support</span>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-slate-500">
            <button
              onClick={() => setCurrentView('privacy')}
              className="hover:text-slate-800 transition-colors"
            >
              Privacy &amp; Safety
            </button>
            <span aria-hidden="true">·</span>
            <button
              onClick={openCrisisModal}
              className="text-rose-600 hover:text-rose-700 font-medium flex items-center gap-1"
            >
              <Phone className="w-3 h-3" />
              24/7 Helplines: 14416 / 112
            </button>
            <span aria-hidden="true">·</span>
            <span>Non-Diagnostic Emotional Companion</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainContent />
    </AppProvider>
  );
}
