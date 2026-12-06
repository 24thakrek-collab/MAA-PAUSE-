import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Appointment,
  CareItem,
  HelpRequest,
  MoodEntry,
  MotherProfile,
  TrustedContact,
  UserRole,
} from '../types';
import {
  INITIAL_CARE_PLAN,
  INITIAL_HELP_REQUESTS,
  INITIAL_MOOD_HISTORY,
  INITIAL_MOTHER_PROFILE,
  INITIAL_TRUSTED_CONTACTS,
} from '../data/mockData';

export type ActiveView =
  | 'landing'
  | 'onboarding'
  | 'dashboard'
  | 'chat'
  | 'checkin'
  | 'history'
  | 'need-help'
  | 'family-support'
  | 'family-dashboard'
  | 'doctor-directory'
  | 'appointment'
  | 'care-plan'
  | 'privacy';

interface AppContextType {
  currentRole: UserRole;
  setCurrentRole: (role: UserRole) => void;
  currentView: ActiveView;
  setCurrentView: (view: ActiveView) => void;
  motherProfile: MotherProfile;
  setMotherProfile: React.Dispatch<React.SetStateAction<MotherProfile>>;
  moodHistory: MoodEntry[];
  addMoodEntry: (entry: Omit<MoodEntry, 'id'>) => void;
  helpRequests: HelpRequest[];
  sendHelpRequest: (request: Omit<HelpRequest, 'id' | 'timestamp' | 'status'>) => HelpRequest;
  acknowledgeHelpRequest: (id: string, newStatus?: HelpRequest['status']) => void;
  trustedContacts: TrustedContact[];
  updateContact: (id: string, updates: Partial<TrustedContact>) => void;
  addContact: (contact: Omit<TrustedContact, 'id' | 'status'>) => void;
  appointments: Appointment[];
  bookAppointment: (apt: Omit<Appointment, 'id' | 'createdAt' | 'status'>) => Appointment;
  cancelAppointment: (id: string) => void;
  carePlan: CareItem[];
  toggleCareItem: (id: string) => void;
  crisisModalOpen: boolean;
  openCrisisModal: () => void;
  closeCrisisModal: () => void;
  isLoggedIn: boolean;
  login: (role: UserRole, customProfile?: Partial<MotherProfile>) => void;
  logout: () => void;
  activeScenario: string | null;
  loadScenario: (scenarioKey: 'A' | 'B' | 'C' | 'D' | 'E') => void;
  resetAllData: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(() => {
    try {
      return localStorage.getItem('maapause_logged_in') === 'true';
    } catch {
      return false;
    }
  });
  const [currentRole, setCurrentRole] = useState<UserRole>('mother');
  const [currentView, setCurrentView] = useState<ActiveView>('dashboard');
  const [crisisModalOpen, setCrisisModalOpen] = useState(false);
  const [activeScenario, setActiveScenario] = useState<string | null>(null);

  // Local storage backed state
  const [motherProfile, setMotherProfile] = useState<MotherProfile>(() => {
    try {
      const saved = localStorage.getItem('maapause_profile');
      return saved ? JSON.parse(saved) : INITIAL_MOTHER_PROFILE;
    } catch {
      return INITIAL_MOTHER_PROFILE;
    }
  });

  const [moodHistory, setMoodHistory] = useState<MoodEntry[]>(() => {
    try {
      const saved = localStorage.getItem('maapause_moods');
      return saved ? JSON.parse(saved) : INITIAL_MOOD_HISTORY;
    } catch {
      return INITIAL_MOOD_HISTORY;
    }
  });

  const [helpRequests, setHelpRequests] = useState<HelpRequest[]>(() => {
    try {
      const saved = localStorage.getItem('maapause_requests');
      return saved ? JSON.parse(saved) : INITIAL_HELP_REQUESTS;
    } catch {
      return INITIAL_HELP_REQUESTS;
    }
  });

  const [trustedContacts, setTrustedContacts] = useState<TrustedContact[]>(() => {
    try {
      const saved = localStorage.getItem('maapause_contacts');
      return saved ? JSON.parse(saved) : INITIAL_TRUSTED_CONTACTS;
    } catch {
      return INITIAL_TRUSTED_CONTACTS;
    }
  });

  const [appointments, setAppointments] = useState<Appointment[]>(() => {
    try {
      const saved = localStorage.getItem('maapause_appointments');
      return saved ? JSON.parse(saved) : [
        {
          id: 'apt-sample-1',
          doctorId: 'doc-1',
          doctorName: 'Dr. Jack Moore',
          doctorRole: 'Reproductive Psychiatrist',
          date: 'Tomorrow, Nov 6',
          timeSlot: '02:30 PM',
          consultationMode: 'video',
          concernDescription: 'Ongoing sleep deprivation and feeling tearful during evening feedings.',
          shareMoodData: true,
          status: 'confirmed',
          createdAt: 'Nov 4, 2026',
        }
      ];
    } catch {
      return [];
    }
  });

  const [carePlan, setCarePlan] = useState<CareItem[]>(() => {
    try {
      const saved = localStorage.getItem('maapause_care');
      return saved ? JSON.parse(saved) : INITIAL_CARE_PLAN;
    } catch {
      return INITIAL_CARE_PLAN;
    }
  });

  // Sync with localStorage
  useEffect(() => {
    localStorage.setItem('maapause_profile', JSON.stringify(motherProfile));
  }, [motherProfile]);

  useEffect(() => {
    localStorage.setItem('maapause_moods', JSON.stringify(moodHistory));
  }, [moodHistory]);

  useEffect(() => {
    localStorage.setItem('maapause_requests', JSON.stringify(helpRequests));
  }, [helpRequests]);

  useEffect(() => {
    localStorage.setItem('maapause_contacts', JSON.stringify(trustedContacts));
  }, [trustedContacts]);

  useEffect(() => {
    localStorage.setItem('maapause_appointments', JSON.stringify(appointments));
  }, [appointments]);

  useEffect(() => {
    localStorage.setItem('maapause_care', JSON.stringify(carePlan));
  }, [carePlan]);

  const addMoodEntry = (entry: Omit<MoodEntry, 'id'>) => {
    const newEntry: MoodEntry = {
      ...entry,
      id: `mood-${Date.now()}`,
    };
    setMoodHistory((prev) => [newEntry, ...prev]);
  };

  const sendHelpRequest = (reqData: Omit<HelpRequest, 'id' | 'timestamp' | 'status'>): HelpRequest => {
    const newReq: HelpRequest = {
      ...reqData,
      id: `req-${Date.now()}`,
      timestamp: 'Just now',
      status: 'delivered',
    };
    setHelpRequests((prev) => [newReq, ...prev]);
    return newReq;
  };

  const acknowledgeHelpRequest = (id: string, newStatus: HelpRequest['status'] = 'acknowledged') => {
    setHelpRequests((prev) =>
      prev.map((r) =>
        r.id === id
          ? {
              ...r,
              status: newStatus,
              acknowledgedAt: 'Just now',
            }
          : r
      )
    );
  };

  const updateContact = (id: string, updates: Partial<TrustedContact>) => {
    setTrustedContacts((prev) =>
      prev.map((c) => (c.id === id ? { ...c, ...updates } : c))
    );
  };

  const addContact = (contactData: Omit<TrustedContact, 'id' | 'status'>) => {
    const newContact: TrustedContact = {
      ...contactData,
      id: `contact-${Date.now()}`,
      status: 'invited',
    };
    setTrustedContacts((prev) => [...prev, newContact]);
  };

  const bookAppointment = (aptData: Omit<Appointment, 'id' | 'createdAt' | 'status'>): Appointment => {
    const newApt: Appointment = {
      ...aptData,
      id: `apt-${Date.now()}`,
      status: 'confirmed',
      createdAt: 'Today',
    };
    setAppointments((prev) => [newApt, ...prev]);
    return newApt;
  };

  const cancelAppointment = (id: string) => {
    setAppointments((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status: 'cancelled' } : a))
    );
  };

  const toggleCareItem = (id: string) => {
    setCarePlan((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  const openCrisisModal = () => setCrisisModalOpen(true);
  const closeCrisisModal = () => setCrisisModalOpen(false);

  const login = (role: UserRole, customProfile?: Partial<MotherProfile>) => {
    setIsLoggedIn(true);
    setCurrentRole(role);
    if (customProfile) {
      setMotherProfile((prev) => ({ ...prev, ...customProfile }));
    }
    try {
      localStorage.setItem('maapause_logged_in', 'true');
    } catch {}

    if (role === 'family') {
      setCurrentView('family-dashboard');
    } else if (role === 'doctor') {
      setCurrentView('doctor-directory');
    } else {
      setCurrentView('dashboard');
    }
  };

  const logout = () => {
    setIsLoggedIn(false);
    try {
      localStorage.removeItem('maapause_logged_in');
    } catch {}
    setCurrentView('onboarding');
  };

  const resetAllData = () => {
    setMotherProfile(INITIAL_MOTHER_PROFILE);
    setMoodHistory(INITIAL_MOOD_HISTORY);
    setHelpRequests(INITIAL_HELP_REQUESTS);
    setTrustedContacts(INITIAL_TRUSTED_CONTACTS);
    setCarePlan(INITIAL_CARE_PLAN);
    setIsLoggedIn(false);
    localStorage.clear();
  };

  // Quick demo scenario presets
  const loadScenario = (key: 'A' | 'B' | 'C' | 'D' | 'E') => {
    setIsLoggedIn(true);
    try {
      localStorage.setItem('maapause_logged_in', 'true');
    } catch {}
    setActiveScenario(key);
    switch (key) {
      case 'A':
        // Scenario A: Mother feels lonely & overwhelmed -> Jump to MAA Companion Chat
        setCurrentRole('mother');
        setCurrentView('chat');
        break;
      case 'B':
        // Scenario B: Multi-day distress trend -> Jump to Wellness History with persistent low mood alert
        setCurrentRole('mother');
        setCurrentView('history');
        break;
      case 'C':
        // Scenario C: Cannot explain emotions -> Jump to I Need Help, but can't explain
        setCurrentRole('mother');
        setCurrentView('need-help');
        break;
      case 'D':
        // Scenario D: Wants professional therapist -> Jump to Doctor Directory
        setCurrentRole('mother');
        setCurrentView('doctor-directory');
        break;
      case 'E':
        // Scenario E: Immediate danger & urgent safety support screen
        setCurrentRole('mother');
        openCrisisModal();
        break;
    }
  };

  return (
    <AppContext.Provider
      value={{
        isLoggedIn,
        login,
        logout,
        currentRole,
        setCurrentRole,
        currentView,
        setCurrentView,
        motherProfile,
        setMotherProfile,
        moodHistory,
        addMoodEntry,
        helpRequests,
        sendHelpRequest,
        acknowledgeHelpRequest,
        trustedContacts,
        updateContact,
        addContact,
        appointments,
        bookAppointment,
        cancelAppointment,
        carePlan,
        toggleCareItem,
        crisisModalOpen,
        openCrisisModal,
        closeCrisisModal,
        activeScenario,
        loadScenario,
        resetAllData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
