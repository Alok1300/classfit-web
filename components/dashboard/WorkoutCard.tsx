'use client';

import { useState } from 'react';
import { WorkoutDay, Exercise } from '@/types';
import Badge from '@/components/ui/Badge';
import { Clock, CheckCircle, Circle, ChevronDown, ChevronUp } from 'lucide-react';

interface WorkoutCardProps {
  day: WorkoutDay;
  isToday?: boolean;
}

export default function WorkoutCard({ day, isToday = false }: WorkoutCardProps) {
  const [expanded, setExpanded] = useState(isToday);
  const [completed, setCompleted] = useState<Set<string>>(new Set());

  const toggle = (name: string) => {
    setCompleted((prev) => {
      const next = new Set(prev);
      if (next.has(name)) next.delete(name);
      else next.add(name);
      return next;
    });
  };

  const muscleGroupColor = (group: string): 'blue' | 'green' | 'purple' | 'amber' => {
    if (group.includes('Chest') || group.includes('Shoulder')) return 'blue';
    if (group.includes('Leg') || group.includes('Glute')) return 'green';
    if (group.includes('Back') || group.includes('Bicep')) return 'purple';
    return 'amber';
  };

  return (
    <div className={`glass-card overflow-hidden ${isToday ? 'border-[var(--accent)]/30' : ''}`}>
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-between p-5 text-left"
      >
        <div>
          <div className="flex items-center gap-2 mb-1">
            {isToday && <span className="text-xs bg-[var(--accent)] text-white px-2 py-0.5 rounded-full font-medium">Today</span>}
            <span className="font-semibold text-[var(--text)]">{day.day}</span>
          </div>
          <p className="text-sm text-[var(--text-2)]">{day.focus}</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 text-xs text-[var(--text-3)]">
            <Clock size={13} />
            {day.duration} min
          </div>
          {expanded ? <ChevronUp size={18} className="text-[var(--text-3)]" /> : <ChevronDown size={18} className="text-[var(--text-3)]" />}
        </div>
      </button>

      {expanded && (
        <div className="px-5 pb-5 flex flex-col gap-3 border-t border-[var(--border)]">
          <div className="pt-4 flex flex-col gap-2.5">
            {day.exercises.map((ex: Exercise) => (
              <div
                key={ex.name}
                className={`flex items-center gap-3 p-3 rounded-xl border transition-all ${completed.has(ex.name) ? 'border-[var(--green)]/30 bg-[var(--green)]/5' : 'border-[var(--border)] bg-[var(--surface)]'}`}
              >
                <button onClick={() => toggle(ex.name)} className="shrink-0">
                  {completed.has(ex.name)
                    ? <CheckCircle size={20} className="text-[var(--green)]" />
                    : <Circle size={20} className="text-[var(--text-3)]" />
                  }
                </button>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className={`font-medium text-sm ${completed.has(ex.name) ? 'line-through text-[var(--text-3)]' : 'text-[var(--text)]'}`}>
                      {ex.name}
                    </span>
                    <Badge label={ex.muscleGroup} color={muscleGroupColor(ex.muscleGroup)} size="sm" />
                  </div>
                  <p className="text-xs text-[var(--text-3)] mt-0.5">
                    {ex.sets} sets × {ex.reps} · Rest {ex.rest}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
