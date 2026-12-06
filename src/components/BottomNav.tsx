import React from 'react';
import { useApp, ActiveView } from '../context/AppContext';
import { LayoutDashboard, MessageCircleHeart, HeartHandshake, Sparkles, UserCheck } from 'lucide-react';

export const BottomNav: React.FC = () => {
  const { currentView, setCurrentView, currentRole, isLoggedIn } = useApp();

  if (!isLoggedIn) return null;

  const tabs: { id: ActiveView; label: string; icon: React.ComponentType<{ className?: string }> }[] =
    currentRole === 'family'
      ? [
          { id: 'family-dashboard', label: 'Family Hub', icon: LayoutDashboard },
          { id: 'need-help', label: 'Alerts', icon: HeartHandshake },
          { id: 'doctor-directory', label: 'Specialists', icon: Sparkles },
          { id: 'care-plan', label: 'Guide', icon: MessageCircleHeart },
        ]
      : [
          { id: 'dashboard', label: 'Home', icon: LayoutDashboard },
          { id: 'chat', label: 'Companion', icon: MessageCircleHeart },
          { id: 'need-help', label: 'Need Help', icon: HeartHandshake },
          { id: 'care-plan', label: 'Care Plan', icon: Sparkles },
          { id: 'family-support', label: 'Family', icon: UserCheck },
        ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-rose-100 lg:hidden shadow-lg shadow-slate-900/5">
      <div className="grid grid-cols-5 items-center h-16 px-1 max-w-md mx-auto">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = currentView === tab.id;
          const isNeedHelp = tab.id === 'need-help';

          return (
            <button
              key={tab.id}
              onClick={() => setCurrentView(tab.id)}
              className="flex flex-col items-center justify-center h-full min-h-[44px] min-w-[44px] transition-colors relative"
            >
              {isNeedHelp ? (
                <div className="w-10 h-10 -mt-3 rounded-full bg-rose-500 text-white flex items-center justify-center shadow-md shadow-rose-500/30">
                  <Icon className="w-5 h-5" />
                </div>
              ) : (
                <Icon
                  className={`w-5 h-5 transition-transform ${
                    isActive ? 'text-rose-600 scale-110' : 'text-slate-400'
                  }`}
                />
              )}
              <span
                className={`text-[10px] font-medium tracking-tight mt-1 truncate max-w-[56px] ${
                  isActive ? 'text-rose-600 font-semibold' : 'text-slate-500'
                }`}
              >
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
