'use client';

import { ButtonHTMLAttributes, ReactNode } from 'react';
import { Loader2 } from 'lucide-react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  icon?: ReactNode;
  fullWidth?: boolean;
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  icon,
  fullWidth = false,
  disabled,
  className = '',
  ...props
}: ButtonProps) {
  const baseClass = variant === 'primary' ? 'btn-primary' : 'btn-outline';

  const sizeStyles = {
    sm: 'text-sm px-4 py-2',
    md: 'text-sm px-5 py-3',
    lg: 'text-base px-7 py-3.5',
  };

  const dangerStyle = variant === 'danger'
    ? 'bg-red-500/10 border border-red-500/30 text-red-400 hover:bg-red-500/20 hover:border-red-500/50'
    : '';
  const ghostStyle = variant === 'ghost'
    ? 'bg-transparent border-none text-[var(--text-2)] hover:text-[var(--text)] hover:bg-[var(--surface-2)]'
    : '';

  return (
    <button
      {...props}
      disabled={disabled || loading}
      className={`
        inline-flex items-center justify-center gap-2 font-semibold rounded-xl
        transition-all duration-200 cursor-pointer
        ${variant === 'primary' ? 'btn-primary' : ''}
        ${variant === 'outline' ? 'btn-outline' : ''}
        ${variant === 'danger' ? dangerStyle : ''}
        ${variant === 'ghost' ? ghostStyle : ''}
        ${sizeStyles[size]}
        ${fullWidth ? 'w-full' : ''}
        ${disabled || loading ? 'opacity-50 cursor-not-allowed' : ''}
        ${className}
      `}
    >
      {loading ? <Loader2 size={16} className="animate-spin" /> : icon}
      {children}
    </button>
  );
}
