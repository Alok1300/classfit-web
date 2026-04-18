'use client';

import { Goal } from '@/types';

const goals: { value: Goal; label: string; emoji: string; description: string }[] = [
  { value: 'lose_weight', label: 'Lose Weight', emoji: '🔥', description: 'Burn fat and slim down with targeted workouts and nutrition' },
  { value: 'build_muscle', label: 'Build Muscle', emoji: '💪', description: 'Gain lean muscle mass with strength training plans' },
  { value: 'maintain', label: 'Stay Fit', emoji: '⚡', description: 'Maintain your current fitness and build healthy habits' },
  { value: 'improve_endurance', label: 'Improve Endurance', emoji: '🏃', description: 'Boost stamina and cardiovascular fitness' },
];

interface GoalPickerProps {
  value: Goal;
  onChange: (goal: Goal) => void;
}

export default function GoalPicker({ value, onChange }: GoalPickerProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {goals.map((g) => (
        <button
          key={g.value}
          type="button"
          onClick={() => onChange(g.value)}
          className={`
            p-5 rounded-2xl border text-left transition-all duration-200
            ${value === g.value
              ? 'border-[var(--accent)] bg-[rgba(59,130,246,0.12)] shadow-[0_0_20px_var(--accent-glow)]'
              : 'border-[var(--border)] bg-[var(--card)] hover:border-[var(--border-hover)] hover:bg-[var(--card-2)]'
            }
          `}
          id={`goal-${g.value}`}
        >
          <div className="text-3xl mb-3">{g.emoji}</div>
          <div className="font-semibold text-[var(--text)] mb-1">{g.label}</div>
          <div className="text-xs text-[var(--text-3)] leading-relaxed">{g.description}</div>
        </button>
      ))}
    </div>
  );
}
