import { UserProfile } from '@/types';

export function calculateBMI(weightKg: number, heightCm: number): { bmi: number; category: string } {
  const heightM = heightCm / 100;
  const bmi = parseFloat((weightKg / (heightM * heightM)).toFixed(1));
  let category = 'Normal';
  if (bmi < 18.5) category = 'Underweight';
  else if (bmi < 25) category = 'Normal';
  else if (bmi < 30) category = 'Overweight';
  else category = 'Obese';
  return { bmi, category };
}

const activityMultipliers: Record<UserProfile['profile']['activityLevel'], number> = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  active: 1.725,
  very_active: 1.9,
};

export function calculateTDEE(
  age: number,
  gender: 'male' | 'female' | 'other',
  weightKg: number,
  heightCm: number,
  activityLevel: UserProfile['profile']['activityLevel']
): number {
  // Mifflin-St Jeor equation
  let bmr: number;
  if (gender === 'male') {
    bmr = 10 * weightKg + 6.25 * heightCm - 5 * age + 5;
  } else {
    bmr = 10 * weightKg + 6.25 * heightCm - 5 * age - 161;
  }
  const tdee = Math.round(bmr * activityMultipliers[activityLevel]);
  return tdee;
}

export function goalLabel(goal: UserProfile['profile']['goal']): string {
  const map: Record<string, string> = {
    lose_weight: 'Lose Weight',
    build_muscle: 'Build Muscle',
    maintain: 'Maintain Weight',
    improve_endurance: 'Improve Endurance',
  };
  return map[goal] ?? goal;
}

export function activityLabel(level: UserProfile['profile']['activityLevel']): string {
  const map: Record<string, string> = {
    sedentary: 'Sedentary',
    light: 'Lightly Active',
    moderate: 'Moderately Active',
    active: 'Very Active',
    very_active: 'Extra Active',
  };
  return map[level] ?? level;
}
