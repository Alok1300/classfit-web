'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useAppStore } from '@/lib/store';
import { getDailyLog, saveDailyLog, cacheDailyTip } from '@/lib/db';
import StatCard from '@/components/dashboard/StatCard';
import AITipCard from '@/components/dashboard/AITipCard';
import WaterTracker from '@/components/dashboard/WaterTracker';
import WeeklyChart from '@/components/dashboard/WeeklyChart';
import WorkoutCard from '@/components/dashboard/WorkoutCard';
import { Flame, Footprints, Droplets, Trophy, Dumbbell } from 'lucide-react';
import { DailyLog } from '@/types';

const today = new Date().toISOString().split('T')[0];
const todayFormatted = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

const sampleChartData = [
  { day: 'Mon', calories: 1850 },
  { day: 'Tue', calories: 2100 },
  { day: 'Wed', calories: 1750 },
  { day: 'Thu', calories: 2200 },
  { day: 'Fri', calories: 1950 },
  { day: 'Sat', calories: 2050 },
  { day: 'Sun', calories: 1900 },
];

export default function DashboardPage() {
  const { user, userProfile } = useAuth();
  const { dailyLog, setDailyLog, workoutPlan, setWorkoutPlan } = useAppStore();
  const [tipLoading, setTipLoading] = useState(false);
  const [tip, setTip] = useState<string | undefined>(userProfile?.aiCache?.dailyTip);

  useEffect(() => {
    if (!user) return;
    // Load today's log
    getDailyLog(user.id, today).then((log) => {
      if (log) setDailyLog(log);
      else {
        const newLog: DailyLog = { date: today, caloriesConsumed: 0, caloriesBurned: 0, steps: 0, waterIntake: 0, workoutCompleted: false };
        setDailyLog(newLog);
        saveDailyLog(user.id, newLog);
      }
    });
  }, [user, setDailyLog]);

  useEffect(() => {
    // Load daily tip
    if (!userProfile) return;
    const cachedTip = userProfile.aiCache?.dailyTip;
    const tipDate = userProfile.aiCache?.tipDate;
    if (cachedTip && tipDate === today) {
      setTip(cachedTip);
    } else if (userProfile.profile) {
      fetchTip();
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userProfile]);

  const fetchTip = async () => {
    setTipLoading(true);
    try {
      const res = await fetch('/api/ai/tip', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          goal: userProfile?.profile?.goal ?? 'maintain',
          name: userProfile?.name ?? 'there',
        }),
      });
      if (!res.ok) throw new Error();
      const data = await res.json();
      setTip(data.tip);
      if (user?.id) await cacheDailyTip(user.id, data.tip);
    } catch {
      setTip('Stay consistent — every workout brings you closer to your goal! 💪');
    } finally {
      setTipLoading(false);
    }
  };

  const generateWorkoutPlan = async () => {
    if (!userProfile?.profile) return;
    try {
      const res = await fetch('/api/ai/workout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ profile: userProfile.profile }),
      });
      if (!res.ok) throw new Error();
      const plan = await res.json();
      setWorkoutPlan(plan);
    } catch {
      console.error('Failed to generate workout plan');
    }
  };

  useEffect(() => {
    if (userProfile?.aiCache?.workoutPlan) {
      setWorkoutPlan(userProfile.aiCache.workoutPlan);
    } else if (userProfile?.onboardingComplete && !workoutPlan) {
      generateWorkoutPlan();
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userProfile]);

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
  const firstName = userProfile?.name?.split(' ')[0] ?? 'there';

  return (
    <div className="flex flex-col gap-8 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-[var(--text)]">
          {greeting}, {firstName}! 👋
        </h1>
        <p className="text-[var(--text-2)] mt-1">{todayFormatted}</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Calories" value={dailyLog?.caloriesConsumed ?? 0} unit="kcal"
          icon={<Flame size={20} className="text-amber-400" />} iconBg="bg-amber-500/15" trend={3} />
        <StatCard label="Steps" value={dailyLog?.steps?.toLocaleString() ?? '0'}
          icon={<Footprints size={20} className="text-green-400" />} iconBg="bg-green-500/15" />
        <StatCard label="Water" value={dailyLog?.waterIntake ?? 0} unit="glasses"
          icon={<Droplets size={20} className="text-blue-400" />} iconBg="bg-blue-500/15" />
        <StatCard label="Streak" value={userProfile?.stats?.currentStreak ?? 0} unit="days"
          icon={<Trophy size={20} className="text-purple-400" />} iconBg="bg-purple-500/15" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main area - 2 cols */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          {/* AI Tip */}
          <AITipCard tip={tip} loading={tipLoading} onRefresh={fetchTip} />

          {/* Weekly Chart */}
          <div className="glass-card p-6">
            <h2 className="font-semibold text-[var(--text)] mb-4">Calorie Trend (This Week)</h2>
            <WeeklyChart data={sampleChartData} dataKey="calories" label="Calories" />
          </div>

          {/* Today's Workout */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Dumbbell size={18} className="text-[var(--accent)]" />
              <h2 className="font-semibold text-[var(--text)]">Today&apos;s Workout</h2>
            </div>
            {workoutPlan?.days?.[0] ? (
              <WorkoutCard day={workoutPlan.days[0]} isToday />
            ) : (
              <div className="glass-card p-8 text-center">
                <Dumbbell size={32} className="text-[var(--text-3)] mx-auto mb-3" />
                <p className="text-[var(--text-2)] mb-4">Generating your AI workout plan...</p>
                <button onClick={generateWorkoutPlan} className="btn-primary text-sm px-5 py-2.5">
                  Generate Plan
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Side area - 1 col */}
        <div className="flex flex-col gap-6">
          <WaterTracker />

          {/* Quick Stats */}
          <div className="glass-card p-6">
            <h3 className="font-semibold text-[var(--text)] mb-4">Your Stats</h3>
            <div className="flex flex-col gap-3">
              {[
                { label: 'BMI', value: userProfile?.stats?.bmi?.toFixed(1) ?? '—', sub: userProfile?.stats?.bmiCategory ?? '' },
                { label: 'Daily Calories (TDEE)', value: `${userProfile?.stats?.tdee ?? 0}`, sub: 'kcal/day' },
                { label: 'Goal', value: userProfile?.profile?.goal?.replace(/_/g, ' ') ?? '—', sub: '' },
              ].map(({ label, value, sub }) => (
                <div key={label} className="flex justify-between items-center py-2 border-b border-[var(--border)] last:border-none">
                  <span className="text-sm text-[var(--text-2)]">{label}</span>
                  <div className="text-right">
                    <span className="text-sm font-semibold text-[var(--text)] capitalize">{value}</span>
                    {sub && <span className="text-xs text-[var(--text-3)] ml-1">{sub}</span>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
