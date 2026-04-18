export interface UserProfile {
  uid: string;
  name: string;
  email: string;
  photoURL?: string;
  createdAt: string;
  profile: {
    age: number;
    gender: 'male' | 'female' | 'other';
    height: number; // cm
    weight: number; // kg
    goal: 'lose_weight' | 'build_muscle' | 'maintain' | 'improve_endurance';
    activityLevel: 'sedentary' | 'light' | 'moderate' | 'active' | 'very_active';
    diet: 'balanced' | 'vegetarian' | 'vegan' | 'keto' | 'paleo';
  };
  stats: {
    bmi: number;
    bmiCategory: string;
    tdee: number;
    currentStreak: number;
    longestStreak: number;
  };
  settings: {
    notifications: boolean;
  };
  aiCache?: {
    workoutPlan?: WorkoutPlan;
    mealPlan?: MealPlan;
    dailyTip?: string;
    tipDate?: string;
    planDate?: string;
  };
  onboardingComplete?: boolean;
}

export interface Exercise {
  name: string;
  sets: number;
  reps: string;
  rest: string;
  muscleGroup: string;
  notes?: string;
}

export interface WorkoutDay {
  day: string;
  focus: string;
  exercises: Exercise[];
  duration: number; // minutes
}

export interface WorkoutPlan {
  days: WorkoutDay[];
  generatedAt: string;
}

export interface Meal {
  name: string;
  description: string;
  calories: number;
  protein: number; // g
  carbs: number; // g
  fat: number; // g
  ingredients: string[];
}

export interface MealPlan {
  breakfast: Meal;
  lunch: Meal;
  dinner: Meal;
  snack: Meal;
  totalCalories: number;
  totalProtein: number;
  totalCarbs: number;
  totalFat: number;
  generatedAt: string;
}

export interface DailyLog {
  date: string;
  caloriesConsumed: number;
  caloriesBurned: number;
  steps: number;
  waterIntake: number; // glasses
  workoutCompleted: boolean;
}

export interface WeightEntry {
  id: string;
  date: string;
  weight: number; // kg
}

export type Goal = UserProfile['profile']['goal'];
export type ActivityLevel = UserProfile['profile']['activityLevel'];
export type Diet = UserProfile['profile']['diet'];
