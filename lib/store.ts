import { create } from 'zustand';
import { UserProfile, WorkoutPlan, MealPlan, DailyLog } from '@/types';

interface AppStore {
  userProfile: UserProfile | null;
  workoutPlan: WorkoutPlan | null;
  mealPlan: MealPlan | null;
  dailyLog: DailyLog | null;
  sidebarOpen: boolean;
  setUserProfile: (profile: UserProfile | null) => void;
  setWorkoutPlan: (plan: WorkoutPlan | null) => void;
  setMealPlan: (plan: MealPlan | null) => void;
  setDailyLog: (log: DailyLog | null) => void;
  setSidebarOpen: (open: boolean) => void;
  updateWaterIntake: (glasses: number) => void;
}

export const useAppStore = create<AppStore>((set) => ({
  userProfile: null,
  workoutPlan: null,
  mealPlan: null,
  dailyLog: null,
  sidebarOpen: true,
  setUserProfile: (profile) => set({ userProfile: profile }),
  setWorkoutPlan: (plan) => set({ workoutPlan: plan }),
  setMealPlan: (plan) => set({ mealPlan: plan }),
  setDailyLog: (log) => set({ dailyLog: log }),
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  updateWaterIntake: (glasses) =>
    set((state) => ({
      dailyLog: state.dailyLog
        ? { ...state.dailyLog, waterIntake: glasses }
        : null,
    })),
}));
