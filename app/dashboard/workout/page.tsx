'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useAppStore } from '@/lib/store';
import { cacheWorkoutPlan } from '@/lib/db';
import WorkoutCard from '@/components/dashboard/WorkoutCard';
import Button from '@/components/ui/Button';
import { Dumbbell, RefreshCw, Zap } from 'lucide-react';
import { SkeletonCard } from '@/components/ui/Skeleton';
import { WorkoutPlan } from '@/types';
import toast from 'react-hot-toast';

export default function WorkoutPage() {
  const { user, userProfile } = useAuth();
  const { workoutPlan, setWorkoutPlan } = useAppStore();
  const [loading, setLoading] = useState(false);

  const currentDay = new Date().toLocaleDateString('en-US', { weekday: 'long' });

  const generatePlan = async () => {
    if (!userProfile?.profile) { toast.error('Profile not loaded yet'); return; }
    setLoading(true);
    try {
      const res = await fetch('/api/ai/workout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ profile: userProfile.profile }),
      });
      if (!res.ok) throw new Error('API error');
      const plan: WorkoutPlan = await res.json();
      setWorkoutPlan(plan);
      await cacheWorkoutPlan(user.id, plan);
      toast.success('Workout plan generated!');
    } catch {
      toast.error('Failed to generate workout plan. Check your Groq API key.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!workoutPlan && userProfile?.aiCache?.workoutPlan) {
      setWorkoutPlan(userProfile.aiCache.workoutPlan);
    }
  }, [userProfile, workoutPlan, setWorkoutPlan]);

  return (
    <div className="flex flex-col gap-8 animate-fade-in">
      <div className="flex items-start justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-bold text-[var(--text)] flex items-center gap-3">
            <Dumbbell size={28} className="text-[var(--accent)]" />
            Weekly Workout Plan
          </h1>
          <p className="text-[var(--text-2)] mt-1">AI-generated & personalized for your goals</p>
        </div>
        <Button
          onClick={generatePlan}
          loading={loading}
          icon={<RefreshCw size={16} />}
          variant="outline"
          id="regenerate-workout-btn"
        >
          Regenerate Plan
        </Button>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 gap-4">
          {Array.from({ length: 7 }).map((_, i) => <SkeletonCard key={i} />)}
        </div>
      ) : workoutPlan?.days?.length ? (
        <div className="flex flex-col gap-4">
          {workoutPlan.days.map((day) => (
            <WorkoutCard key={day.day} day={day} isToday={day.day === currentDay} />
          ))}
        </div>
      ) : (
        <div className="glass-card p-16 text-center">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center mx-auto mb-5">
            <Zap size={28} className="text-[var(--accent)]" />
          </div>
          <h2 className="text-xl font-bold text-[var(--text)] mb-3">Generate Your AI Workout Plan</h2>
          <p className="text-[var(--text-2)] max-w-md mx-auto mb-8 text-sm leading-relaxed">
            Get a personalized 7-day workout plan tailored to your goals and fitness level, created by GPT-4o.
          </p>
          <Button onClick={generatePlan} loading={loading} icon={<Zap size={16} />} id="generate-workout-btn">
            Generate My Plan
          </Button>
        </div>
      )}
    </div>
  );
}
