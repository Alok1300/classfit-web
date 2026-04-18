'use client';

import { Meal } from '@/types';
import Badge from '@/components/ui/Badge';

interface MealCardProps {
  meal: Meal;
  mealType: string;
  emoji: string;
}

export default function MealCard({ meal, mealType, emoji }: MealCardProps) {
  const macros = [
    { label: 'Protein', value: meal.protein, unit: 'g', color: 'bg-blue-500' },
    { label: 'Carbs', value: meal.carbs, unit: 'g', color: 'bg-amber-500' },
    { label: 'Fat', value: meal.fat, unit: 'g', color: 'bg-purple-500' },
  ];

  return (
    <div className="glass-card p-5">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[var(--surface-2)] flex items-center justify-center text-xl">
            {emoji}
          </div>
          <div>
            <p className="text-xs text-[var(--text-3)] font-medium">{mealType}</p>
            <p className="font-semibold text-[var(--text)]">{meal.name}</p>
          </div>
        </div>
        <Badge label={`${meal.calories} kcal`} color="amber" />
      </div>

      <p className="text-xs text-[var(--text-3)] mb-4 leading-relaxed">{meal.description}</p>

      <div className="grid grid-cols-3 gap-2">
        {macros.map((m) => (
          <div key={m.label} className="bg-[var(--surface)] rounded-xl p-3 text-center">
            <div className={`w-1.5 h-1.5 rounded-full ${m.color} mx-auto mb-1.5`} />
            <p className="text-sm font-semibold text-[var(--text)]">{m.value}{m.unit}</p>
            <p className="text-xs text-[var(--text-3)]">{m.label}</p>
          </div>
        ))}
      </div>

      {meal.ingredients && meal.ingredients.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-1.5">
          {meal.ingredients.slice(0, 5).map((ing) => (
            <span key={ing} className="text-xs px-2 py-0.5 rounded-full bg-[var(--surface-2)] text-[var(--text-3)]">
              {ing}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
