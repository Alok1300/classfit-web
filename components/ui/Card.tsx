'use client';

import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  glow?: boolean;
  onClick?: () => void;
}

export default function Card({ children, className = '', hover = false, glow = false, onClick }: CardProps) {
  return (
    <div
      onClick={onClick}
      className={`
        bg-[var(--card)] border border-[var(--border)] rounded-2xl
        transition-all duration-200
        ${hover ? 'hover:border-[var(--border-hover)] hover:shadow-lg hover:shadow-blue-500/10 hover:-translate-y-0.5 cursor-pointer' : ''}
        ${glow ? 'shadow-[0_0_30px_var(--accent-glow)]' : ''}
        ${className}
      `}
    >
      {children}
    </div>
  );
}
