'use client';

import { ReactNode } from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface StatCardProps {
  label: string;
  value: string | number;
  unit?: string;
  icon: ReactNode;
  iconBg?: string;
  trend?: number;
  subtitle?: string;
}

export default function StatCard({ label, value, unit, icon, iconBg = 'bg-blue-500/15', trend, subtitle }: StatCardProps) {
  return (
    <div className="stat-card">
      <div className="flex items-start justify-between mb-4">
        <div className={`w-11 h-11 rounded-xl ${iconBg} flex items-center justify-center`}>
          {icon}
        </div>
        {trend !== undefined && (
          <div className={`flex items-center gap-1 text-xs font-medium ${trend >= 0 ? 'text-[var(--green)]' : 'text-red-400'}`}>
            {trend >= 0 ? <TrendingUp size={13} /> : <TrendingDown size={13} />}
            {Math.abs(trend)}%
          </div>
        )}
      </div>
      <div className="flex items-end gap-1 mb-1">
        <span className="text-2xl font-bold text-[var(--text)]">{value}</span>
        {unit && <span className="text-sm text-[var(--text-3)] mb-0.5">{unit}</span>}
      </div>
      <p className="text-sm text-[var(--text-2)]">{label}</p>
      {subtitle && <p className="text-xs text-[var(--text-3)] mt-0.5">{subtitle}</p>}
    </div>
  );
}
