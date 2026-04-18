'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { updateUserProfile, cacheWorkoutPlan, cacheMealPlan } from '@/lib/db';
import { calculateBMI, calculateTDEE } from '@/lib/calculations';
import { UserProfile, Goal, ActivityLevel, Diet } from '@/types';
import StepIndicator from '@/components/onboarding/StepIndicator';
import GoalPicker from '@/components/onboarding/GoalPicker';
import ActivityPicker from '@/components/onboarding/ActivityPicker';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import toast from 'react-hot-toast';
import { Zap } from 'lucide-react';

const steps = ['Your Info', 'Goal', 'Activity', 'Diet'];

const diets: { value: Diet; label: string; emoji: string }[] = [
  { value: 'balanced', label: 'Balanced', emoji: '🥗' },
  { value: 'vegetarian', label: 'Vegetarian', emoji: '🌿' },
  { value: 'vegan', label: 'Vegan', emoji: '🌱' },
  { value: 'keto', label: 'Keto', emoji: '🥩' },
  { value: 'paleo', label: 'Paleo', emoji: '🦴' },
];

export default function OnboardingPage() {
  const { user, userProfile } = useAuth();
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const [loading, setLoading] = useState(false);

  const [info, setInfo] = useState({ age: '', height: '', weight: '', gender: 'male' as 'male' | 'female' | 'other' });
  const [goal, setGoal] = useState<Goal>('maintain');
  const [activity, setActivity] = useState<ActivityLevel>('moderate');
  const [diet, setDiet] = useState<Diet>('balanced');

  const handleNext = () => {
    if (currentStep === 0) {
      if (!info.age || !info.height || !info.weight) {
        toast.error('Please fill all fields');
        return;
      }
    }
    setCurrentStep((s) => Math.min(s + 1, steps.length - 1));
  };

  const handleFinish = async () => {
    if (!user) { router.push('/login'); return; }
    setLoading(true);
    try {
      const age = parseInt(info.age);
      const height = parseFloat(info.height);
      const weight = parseFloat(info.weight);
      const { bmi, category } = calculateBMI(weight, height);
      const tdee = calculateTDEE(age, info.gender, weight, height, activity);

      const profile: UserProfile = {
        uid: user.id,
        name: userProfile?.name || user.user_metadata?.full_name || 'New User',
        email: userProfile?.email ?? user.email ?? '',
        createdAt: userProfile?.createdAt ?? new Date().toISOString(),
        profile: { age, gender: info.gender, height, weight, goal, activityLevel: activity, diet },
        stats: { bmi, bmiCategory: category, tdee, currentStreak: 0, longestStreak: 0 },
        settings: { notifications: true },
        onboardingComplete: true,
      };

      await saveUserProfile(profile);
      toast.success('Profile saved! Welcome to FitAI! 🎉');
      router.push('/dashboard');
    } catch {
      toast.error('Failed to save profile. Try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--bg)] flex items-center justify-center px-4 py-16">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-blue-600/8 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-purple-600/6 rounded-full blur-3xl" />
      </div>

      <div className="w-full max-w-lg relative">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
              <Zap size={22} className="text-white" />
            </div>
            <span className="text-2xl font-bold gradient-text">FitAI</span>
          </div>
          <h1 className="text-2xl font-bold text-[var(--text)] mb-2">Set up your profile</h1>
          <p className="text-[var(--text-3)] text-sm">This helps us create your personalized AI plan</p>
        </div>

        {/* Step indicator */}
        <div className="mb-8">
          <StepIndicator steps={steps} currentStep={currentStep} />
        </div>

        {/* Step content */}
        <div className="glass-card p-8 animate-fade-in">
          {currentStep === 0 && (
            <div className="flex flex-col gap-5">
              <h2 className="text-lg font-semibold text-[var(--text)]">Tell us about yourself</h2>
              <Input id="ob-age" label="Age" type="number" placeholder="25" value={info.age}
                onChange={(e) => setInfo({ ...info, age: e.target.value })} />
              <div>
                <label className="text-sm font-medium text-[var(--text-2)] block mb-2">Gender</label>
                <div className="flex gap-3">
                  {(['male', 'female', 'other'] as const).map((g) => (
                    <button key={g} type="button" onClick={() => setInfo({ ...info, gender: g })}
                      className={`flex-1 py-2.5 rounded-xl border text-sm font-medium transition-all capitalize ${info.gender === g ? 'border-[var(--accent)] bg-[rgba(59,130,246,0.1)] text-[var(--accent-2)]' : 'border-[var(--border)] text-[var(--text-2)]'}`}>
                      {g}
                    </button>
                  ))}
                </div>
              </div>
              <Input id="ob-height" label="Height (cm)" type="number" placeholder="170" value={info.height}
                onChange={(e) => setInfo({ ...info, height: e.target.value })} />
              <Input id="ob-weight" label="Weight (kg)" type="number" placeholder="70" value={info.weight}
                onChange={(e) => setInfo({ ...info, weight: e.target.value })} />
            </div>
          )}

          {currentStep === 1 && (
            <div className="flex flex-col gap-5">
              <h2 className="text-lg font-semibold text-[var(--text)]">What&apos;s your main goal?</h2>
              <GoalPicker value={goal} onChange={setGoal} />
            </div>
          )}

          {currentStep === 2 && (
            <div className="flex flex-col gap-5">
              <h2 className="text-lg font-semibold text-[var(--text)]">How active are you?</h2>
              <ActivityPicker value={activity} onChange={setActivity} />
            </div>
          )}

          {currentStep === 3 && (
            <div className="flex flex-col gap-5">
              <h2 className="text-lg font-semibold text-[var(--text)]">Diet preference</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {diets.map((d) => (
                  <button key={d.value} type="button" onClick={() => setDiet(d.value)}
                    className={`p-4 rounded-xl border text-center transition-all ${diet === d.value ? 'border-[var(--accent)] bg-[rgba(59,130,246,0.1)]' : 'border-[var(--border)] bg-[var(--card)] hover:border-[var(--border-hover)]'}`}
                    id={`diet-${d.value}`}>
                    <div className="text-2xl mb-2">{d.emoji}</div>
                    <div className="text-sm font-medium text-[var(--text)]">{d.label}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="flex gap-3 mt-8">
            {currentStep > 0 && (
              <Button variant="outline" onClick={() => setCurrentStep((s) => s - 1)} className="flex-1">
                Back
              </Button>
            )}
            {currentStep < steps.length - 1 ? (
              <Button onClick={handleNext} className="flex-1" fullWidth={currentStep === 0}>
                Continue
              </Button>
            ) : (
              <Button onClick={handleFinish} loading={loading} className="flex-1" id="onboarding-finish-btn">
                🚀 Start My Journey
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
