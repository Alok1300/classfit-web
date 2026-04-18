'use client';

interface BadgeProps {
  label: string;
  color?: 'blue' | 'green' | 'purple' | 'amber' | 'red' | 'default';
  size?: 'sm' | 'md';
}

const colorMap = {
  blue: 'bg-blue-500/15 text-blue-400 border-blue-500/20',
  green: 'bg-green-500/15 text-green-400 border-green-500/20',
  purple: 'bg-purple-500/15 text-purple-400 border-purple-500/20',
  amber: 'bg-amber-500/15 text-amber-400 border-amber-500/20',
  red: 'bg-red-500/15 text-red-400 border-red-500/20',
  default: 'bg-[var(--surface-2)] text-[var(--text-2)] border-[var(--border)]',
};

export default function Badge({ label, color = 'default', size = 'md' }: BadgeProps) {
  return (
    <span
      className={`
        inline-flex items-center border rounded-full font-medium
        ${colorMap[color]}
        ${size === 'sm' ? 'text-xs px-2 py-0.5' : 'text-xs px-3 py-1'}
      `}
    >
      {label}
    </span>
  );
}
