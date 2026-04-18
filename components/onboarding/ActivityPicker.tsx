'use client';

import { ActivityLevel } from '@/types';

const levels: { value: ActivityLevel; label: string; description: string; emoji: string }[] = [
  { value: 'sedentary', label: 'Sedentary', description: 'Little to no exercise, desk job', emoji: '🪑' },
  { value: 'light', label: 'Lightly Active', description: 'Light exercise 1–3 days/week', emoji: '🚶' },
  { value: 'moderate', label: 'Moderate', description: 'Moderate exercise 3–5 days/week', emoji: '🏊' },
  { value: 'active', label: 'Very Active', description: 'Hard exercise 6–7 days/week', emoji: '🏋️' },
  { value: 'very_active', label: 'Extra Active', description: 'Very hard exercise & physical job', emoji: '🔥' },
];

interface ActivityPickerProps {
  value: ActivityLevel;
  onChange: (level: ActivityLevel) => void;
}

export default function ActivityPicker({ value, onChange }: ActivityPickerProps) {
  return (
    <div className="flex flex-col gap-3">
      {levels.map((l) => (
        <button
          key={l.value}
          type="button"
          onClick={() => onChange(l.value)}
          className={`
            flex items-center gap-4 p-4 rounded-xl border text-left transition-all duration-200
            ${value === l.value
              ? 'border-[var(--accent)] bg-[rgba(59,130,246,0.1)]'
              : 'border-[var(--border)] bg-[var(--card)] hover:border-[var(--border-hover)]'
            }
          `}
          id={`activity-${l.value}`}
        >
          <span className="text-2xl">{l.emoji}</span>
          <div>
            <div className="font-medium text-[var(--text)]">{l.label}</div>
            <div className="text-xs text-[var(--text-3)]">{l.description}</div>
          </div>
          <div className={`ml-auto w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${value === l.value ? 'border-[var(--accent)] bg-[var(--accent)]' : 'border-[var(--border)]'}`}>
            {value === l.value && <div className="w-2 h-2 rounded-full bg-white" />}
          </div>
        </button>
      ))}
    </div>
  );
}
