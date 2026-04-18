'use client';

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { getUserProfile, saveUserProfile } from '@/lib/db';
import { useAppStore } from '@/lib/store';
import { UserProfile } from '@/types';

// ── Guest / Demo user ──────────────────────────────────────────────────────────
const GUEST_ID = 'guest-demo-user';

const DEFAULT_GUEST_PROFILE: UserProfile = {
  uid: GUEST_ID,
  name: 'Demo User',
  email: 'demo@fitai.com',
  createdAt: new Date().toISOString(),
  profile: {
    age: 25,
    gender: 'male',
    height: 175,
    weight: 75,
    goal: 'build_muscle',
    activityLevel: 'moderate',
    diet: 'balanced',
  },
  stats: {
    bmi: 24.5,
    bmiCategory: 'Normal weight',
    tdee: 2450,
    currentStreak: 3,
    longestStreak: 7,
  },
  settings: { notifications: true },
  aiCache: {},
  onboardingComplete: true,
};

// Fake Supabase-User-like object for guest
const GUEST_USER = {
  id: GUEST_ID,
  email: 'demo@fitai.com',
  user_metadata: { full_name: 'Demo User' },
} as any;

// ── Context types ──────────────────────────────────────────────────────────────
interface AuthContextType {
  user: typeof GUEST_USER;
  userProfile: UserProfile | null;
  loading: boolean;
  signOut: () => Promise<void>;
  signInWithGoogle: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  user: GUEST_USER,
  userProfile: DEFAULT_GUEST_PROFILE,
  loading: false,
  signOut: async () => {},
  signInWithGoogle: async () => {},
});

// ── Provider ───────────────────────────────────────────────────────────────────
export function AuthProvider({ children }: { children: ReactNode }) {
  const [loading, setLoading] = useState(true);
  const { userProfile, setUserProfile } = useAppStore();

  useEffect(() => {
    // Load guest profile from localStorage or use default
    const stored = localStorage.getItem('fitai_guest_profile');
    if (stored) {
      try {
        setUserProfile(JSON.parse(stored));
      } catch {
        setUserProfile(DEFAULT_GUEST_PROFILE);
        localStorage.setItem('fitai_guest_profile', JSON.stringify(DEFAULT_GUEST_PROFILE));
      }
    } else {
      setUserProfile(DEFAULT_GUEST_PROFILE);
      localStorage.setItem('fitai_guest_profile', JSON.stringify(DEFAULT_GUEST_PROFILE));
    }
    setLoading(false);
  }, [setUserProfile]);

  const signOut = async () => {
    // In guest mode, sign-out just resets to home
    window.location.href = '/';
  };

  const signInWithGoogle = async () => {
    // No-op in guest mode
  };

  return (
    <AuthContext.Provider
      value={{ user: GUEST_USER, userProfile, loading, signOut, signInWithGoogle }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
