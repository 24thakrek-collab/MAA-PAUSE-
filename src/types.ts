export type UserRole = 'mother' | 'family' | 'doctor';

export type MoodType = 'happy' | 'calm' | 'okay' | 'sad' | 'anxious' | 'overwhelmed';

export interface MotherProfile {
  name: string;
  preferredName?: string;
  stage: 'first_trimester' | 'second_trimester' | 'third_trimester' | '0_to_6_weeks_postpartum' | '6_to_12_weeks_postpartum' | '3_to_6_months_postpartum' | '6_plus_months_postpartum';
  deliveryDate?: string;
  babyName?: string;
  preferredLanguage: 'English' | 'Hinglish' | 'Hindi';
  emergencyContact: {
    name: string;
    relationship: string;
    phone: string;
  };
  hasGivenConsent: boolean;
}

export interface MoodEntry {
  id: string;
  date: string; // ISO date YYYY-MM-DD
  time: string;
  mood: MoodType;
  sleepHours: number;
  sleepQuality: number; // 1-10
  stressLevel: number; // 1-10
  emotionalSupportRating: number; // 1-10
  wantToTalk: boolean;
  notes?: string;
}

export interface HelpRequest {
  id: string;
  timestamp: string;
  templateKey: string;
  message: string;
  recipientName: string;
  recipientRelationship: string;
  recipientPhone: string;
  shareMoodTrend: boolean;
  requiresSilence: boolean; // "Don't call, just sit with me"
  status: 'sent' | 'delivered' | 'acknowledged' | 'in_action';
  acknowledgedAt?: string;
}

export interface TrustedContact {
  id: string;
  name: string;
  relationship: string;
  phone: string;
  email?: string;
  avatar?: string;
  status: 'active' | 'invited' | 'pending';
  canViewMoodSummary: boolean;
  canViewSleepAlerts: boolean;
  isEmergencyContact: boolean;
}

export interface DoctorProfile {
  id: string;
  name: string;
  role: string;
  qualification: string;
  experienceYears: number;
  areasOfSupport: string[];
  consultationModes: ('video' | 'audio' | 'in_person')[];
  fee: string;
  availableDays: string[];
  availableSlots: string[];
  bio: string;
  rating: number;
  reviewsCount: number;
  isDemo: true;
}

export interface Appointment {
  id: string;
  doctorId: string;
  doctorName: string;
  doctorRole: string;
  date: string;
  timeSlot: string;
  consultationMode: 'video' | 'audio' | 'in_person';
  concernDescription: string;
  shareMoodData: boolean;
  status: 'confirmed' | 'pending' | 'completed' | 'cancelled';
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
  isCrisis?: boolean;
  source?: string;
}

export interface CareItem {
  id: string;
  title: string;
  description: string;
  category: 'rest' | 'connection' | 'reflection' | 'practical' | 'clinical';
  duration: string;
  completed: boolean;
  iconName: string;
}
