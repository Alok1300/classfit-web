'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { getWeightLog, addWeightEntry } from '@/lib/db';
import { calculateBMI } from '@/lib/calculations';
import WeeklyChart from '@/components/dashboard/WeeklyChart';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { TrendingUp, Scale, Flame, Trophy, Plus } from 'lucide-react';
import { WeightEntry } from '@/types';
import toast from 'react-hot-toast';

export default function ProgressPage() {
  const { user, userProfile } = useAuth();
  const [weightLog, setWeightLog] = useState<WeightEntry[]>([]);
  const [newWeight, setNewWeight] = useState('');
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    if (user?.id) {
      getWeightLog(user.id).then(setWeightLog);
    }
  }, [user]);

  const handleAddWeight = async () => {
    if (!newWeight) return;
    const weight = parseFloat(newWeight);
    if (isNaN(weight) || weight < 20 || weight > 500) { toast.error('Enter a valid weight'); return; }
    setAdding(true);
    try {
      const entry: Omit<WeightEntry, 'id'> = { date: new Date().toISOString().split('T')[0], weight };
      const id = await addWeightEntry(user.id, entry);
      setWeightLog((prev) => [...prev, { ...entry, id }]);
      setNewWeight('');
      toast.success('Weight logged! 💪');
    } catch {
      toast.error('Failed to log weight');
    } finally {
      setAdding(false);
    }
  };

  const chartData = weightLog.slice(-7).map((e) => ({
    day: new Date(e.date).toLocaleDateString('en-US', { weekday: 'short' }),
    weight: e.weight,
  }));

  const currentWeight = weightLog.at(-1)?.weight ?? userProfile?.profile?.weight ?? 0;
  const startWeight = weightLog[0]?.weight ?? userProfile?.profile?.weight ?? 0;
  const weightChange = parseFloat((currentWeight - startWeight).toFixed(1));
  const bmiData = currentWeight && userProfile?.profile?.height
    ? calculateBMI(currentWeight, userProfile.profile.height)
    : { bmi: userProfile?.stats?.bmi ?? 0, category: userProfile?.stats?.bmiCategory ?? '' };

  return (
    <div className="flex flex-col gap-8 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold text-[var(--text)] flex items-center gap-3">
          <TrendingUp size={28} className="text-purple-400" />
          Progress Tracker
        </h1>
        <p className="text-[var(--text-2)] mt-1">Track your journey to your goal</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="stat-card">
          <Scale size={20} className="text-blue-400 mb-4" />
          <p className="text-2xl font-bold text-[var(--text)]">{currentWeight} <span className="text-sm text-[var(--text-3)]">kg</span></p>
          <p className="text-sm text-[var(--text-2)]">Current Weight</p>
        </div>
        <div className="stat-card">
          <TrendingUp size={20} className={`mb-4 ${weightChange <= 0 ? 'text-green-400' : 'text-red-400'}`} />
          <p className="text-2xl font-bold text-[var(--text)]">{weightChange > 0 ? '+' : ''}{weightChange} <span className="text-sm text-[var(--text-3)]">kg</span></p>
          <p className="text-sm text-[var(--text-2)]">Total Change</p>
        </div>
        <div className="stat-card">
          <Flame size={20} className="text-amber-400 mb-4" />
          <p className="text-2xl font-bold text-[var(--text)]">{bmiData.bmi}</p>
          <p className="text-sm text-[var(--text-2)]">BMI · {bmiData.category}</p>
        </div>
        <div className="stat-card">
          <Trophy size={20} className="text-purple-400 mb-4" />
          <p className="text-2xl font-bold text-[var(--text)]">{userProfile?.stats?.currentStreak ?? 0} days</p>
          <p className="text-sm text-[var(--text-2)]">Current Streak</p>
        </div>
      </div>

      {/* Weight Chart */}
      <div className="glass-card p-6">
        <h2 className="font-semibold text-[var(--text)] mb-4">Weight History</h2>
        {chartData.length > 1 ? (
          <WeeklyChart data={chartData} dataKey="weight" color="#a855f7" label="kg" />
        ) : (
          <p className="text-[var(--text-3)] text-sm text-center py-8">Log at least 2 entries to see the chart</p>
        )}
      </div>

      {/* Log Weight */}
      <div className="glass-card p-6">
        <h2 className="font-semibold text-[var(--text)] mb-4">Log Today&apos;s Weight</h2>
        <div className="flex gap-3 max-w-sm">
          <Input id="weight-input" type="number" placeholder="Enter weight (kg)" value={newWeight}
            onChange={(e) => setNewWeight(e.target.value)} />
          <Button onClick={handleAddWeight} loading={adding} icon={<Plus size={16} />} id="log-weight-btn">
            Log
          </Button>
        </div>
      </div>

      {/* Weight Log Table */}
      {weightLog.length > 0 && (
        <div className="glass-card overflow-hidden">
          <div className="p-6 border-b border-[var(--border)]">
            <h2 className="font-semibold text-[var(--text)]">Weight Log</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[var(--border)]">
                  <th className="px-6 py-3 text-left text-xs text-[var(--text-3)] font-medium">Date</th>
                  <th className="px-6 py-3 text-left text-xs text-[var(--text-3)] font-medium">Weight</th>
                  <th className="px-6 py-3 text-left text-xs text-[var(--text-3)] font-medium">BMI</th>
                </tr>
              </thead>
              <tbody>
                {[...weightLog].reverse().slice(0, 10).map((entry) => {
                  const bmi = userProfile?.profile?.height ? calculateBMI(entry.weight, userProfile.profile.height).bmi : '—';
                  return (
                    <tr key={entry.id} className="border-b border-[var(--border)]/50 hover:bg-[var(--surface)] transition-colors">
                      <td className="px-6 py-4 text-sm text-[var(--text-2)]">{new Date(entry.date).toLocaleDateString()}</td>
                      <td className="px-6 py-4 text-sm font-semibold text-[var(--text)]">{entry.weight} kg</td>
                      <td className="px-6 py-4 text-sm text-[var(--text-2)]">{bmi}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
