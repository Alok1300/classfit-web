'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useAppStore } from '@/lib/store';
import { cacheMealPlan } from '@/lib/db';
import MealCard from '@/components/dashboard/MealCard';
import Button from '@/components/ui/Button';
import { Salad, RefreshCw, Zap } from 'lucide-react';
import { SkeletonCard } from '@/components/ui/Skeleton';
import { MealPlan } from '@/types';
import toast from 'react-hot-toast';

const mealConfig = [
  { key: 'breakfast' as const, type: 'Breakfast', emoji: '🌅' },
  { key: 'lunch' as const, type: 'Lunch', emoji: '☀️' },
  { key: 'dinner' as const, type: 'Dinner', emoji: '🌙' },
  { key: 'snack' as const, type: 'Snack', emoji: '🍎' },
];

export default function DietPage() {
  const { user, userProfile } = useAuth();
  const { mealPlan, setMealPlan } = useAppStore();
  const [loading, setLoading] = useState(false);

  const generatePlan = async () => {
    if (!userProfile?.profile) { toast.error('Profile not loaded yet'); return; }
    setLoading(true);
    try {
      const res = await fetch('/api/ai/diet', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ profile: userProfile.profile, tdee: userProfile.stats?.tdee ?? 2000 }),
      });
      if (!res.ok) throw new Error('API error');
      const plan: MealPlan = await res.json();
      setMealPlan(plan);
      await cacheMealPlan(user.id, plan);
      toast.success('Meal plan generated!');
    } catch {
      toast.error('Failed to generate meal plan. Check your Groq API key.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!mealPlan && userProfile?.aiCache?.mealPlan) {
      setMealPlan(userProfile.aiCache.mealPlan);
    }
  }, [userProfile, mealPlan, setMealPlan]);

  const macroBar = mealPlan ? [
    { label: 'Protein', value: mealPlan.totalProtein, unit: 'g', color: 'bg-blue-500', pct: Math.round((mealPlan.totalProtein * 4 / mealPlan.totalCalories) * 100) },
    { label: 'Carbs', value: mealPlan.totalCarbs, unit: 'g', color: 'bg-amber-500', pct: Math.round((mealPlan.totalCarbs * 4 / mealPlan.totalCalories) * 100) },
    { label: 'Fat', value: mealPlan.totalFat, unit: 'g', color: 'bg-purple-500', pct: Math.round((mealPlan.totalFat * 9 / mealPlan.totalCalories) * 100) },
  ] : [];

  return (
    <div className="flex flex-col gap-8 animate-fade-in">
      <div className="flex items-start justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-bold text-[var(--text)] flex items-center gap-3">
            <Salad size={28} className="text-green-400" />
            Diet Plan
          </h1>
          <p className="text-[var(--text-2)] mt-1">AI-generated meals personalized to your TDEE</p>
        </div>
        <Button onClick={generatePlan} loading={loading} icon={<RefreshCw size={16} />} variant="outline" id="regenerate-diet-btn">
          Regenerate Plan
        </Button>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)}
        </div>
      ) : mealPlan ? (
        <>
          {/* Macro summary */}
          <div className="glass-card p-6">
            <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
              <h2 className="font-semibold text-[var(--text)]">Daily Nutrition Summary</h2>
              <div className="text-2xl font-black gradient-text">{mealPlan.totalCalories} kcal</div>
            </div>
            <div className="flex gap-2 mb-4">
              {macroBar.map((m) => (
                <div key={m.label} className={`h-2.5 rounded-full ${m.color} transition-all`} style={{ flex: m.pct }} />
              ))}
            </div>
            <div className="grid grid-cols-3 gap-4">
              {macroBar.map((m) => (
                <div key={m.label} className="text-center">
                  <div className={`w-2 h-2 rounded-full ${m.color} mx-auto mb-1`} />
                  <p className="text-lg font-bold text-[var(--text)]">{m.value}{m.unit}</p>
                  <p className="text-xs text-[var(--text-3)]">{m.label} ({m.pct}%)</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {mealConfig.map(({ key, type, emoji }) => (
              mealPlan[key] && <MealCard key={key} meal={mealPlan[key]} mealType={type} emoji={emoji} />
            ))}
          </div>
        </>
      ) : (
        <div className="glass-card p-16 text-center">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-green-500/20 to-teal-500/20 flex items-center justify-center mx-auto mb-5">
            <Salad size={28} className="text-green-400" />
          </div>
          <h2 className="text-xl font-bold text-[var(--text)] mb-3">Generate Your Meal Plan</h2>
          <p className="text-[var(--text-2)] max-w-md mx-auto mb-8 text-sm leading-relaxed">
            Get a personalized daily meal plan with exact macros, calibrated to your TDEE of {userProfile?.stats?.tdee ?? 0} kcal.
          </p>
          <Button onClick={generatePlan} loading={loading} icon={<Zap size={16} />} id="generate-diet-btn">
            Generate My Meal Plan
          </Button>
        </div>
      )}
    </div>
  );
}
