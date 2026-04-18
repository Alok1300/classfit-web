'use client';

import ProgressRing from '@/components/ui/ProgressRing';
import { useAppStore } from '@/lib/store';
import { Droplets, Plus, Minus } from 'lucide-react';

const DAILY_GOAL = 8; // glasses

export default function WaterTracker() {
  const { dailyLog, updateWaterIntake } = useAppStore();
  const current = dailyLog?.waterIntake ?? 0;
  const pct = Math.round((current / DAILY_GOAL) * 100);

  const add = () => updateWaterIntake(Math.min(current + 1, DAILY_GOAL));
  const remove = () => updateWaterIntake(Math.max(current - 1, 0));

  return (
    <div className="glass-card p-6 flex flex-col items-center gap-4">
      <div className="flex items-center gap-2 self-start w-full">
        <Droplets size={18} className="text-blue-400" />
        <span className="font-semibold text-[var(--text)]">Water Intake</span>
      </div>

      <ProgressRing
        value={pct}
        size={130}
        strokeWidth={12}
        color="#3b82f6"
        label={`${current}`}
        sublabel={`/ ${DAILY_GOAL} glasses`}
      />

      <div className="flex items-center gap-4">
        <button
          onClick={remove}
          disabled={current <= 0}
          className="w-10 h-10 rounded-xl border border-[var(--border)] flex items-center justify-center text-[var(--text-2)] hover:bg-[var(--surface-2)] transition-colors disabled:opacity-30"
          aria-label="Remove glass"
        >
          <Minus size={16} />
        </button>
        <div className="flex gap-1.5">
          {Array.from({ length: DAILY_GOAL }).map((_, i) => (
            <div
              key={i}
              className={`w-3 h-5 rounded-sm transition-colors ${i < current ? 'bg-blue-500' : 'bg-[var(--surface-2)]'}`}
            />
          ))}
        </div>
        <button
          onClick={add}
          disabled={current >= DAILY_GOAL}
          className="w-10 h-10 rounded-xl border border-[var(--accent)] bg-[var(--accent)]/10 flex items-center justify-center text-[var(--accent-2)] hover:bg-[var(--accent)]/20 transition-colors disabled:opacity-30"
          aria-label="Add glass"
        >
          <Plus size={16} />
        </button>
      </div>

      <p className="text-xs text-[var(--text-3)]">
        {current >= DAILY_GOAL ? '🎉 Daily goal reached!' : `${DAILY_GOAL - current} more glasses to your goal`}
      </p>
    </div>
  );
}
