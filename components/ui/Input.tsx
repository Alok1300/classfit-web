'use client';

import { InputHTMLAttributes, ReactNode } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: ReactNode;
  rightElement?: ReactNode;
}

export default function Input({ label, error, icon, rightElement, className = '', id, ...props }: InputProps) {
  return (
    <div className="flex flex-col gap-1.5 w-full">
      {label && (
        <label htmlFor={id} className="text-sm font-medium text-[var(--text-2)]">
          {label}
        </label>
      )}
      <div className="relative">
        {icon && (
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-3)]">
            {icon}
          </div>
        )}
        <input
          id={id}
          {...props}
          className={`
            input-field
            ${icon ? 'pl-11' : ''}
            ${rightElement ? 'pr-12' : ''}
            ${error ? 'border-red-500/60 focus:border-red-500' : ''}
            ${className}
          `}
        />
        {rightElement && (
          <div className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--text-3)]">
            {rightElement}
          </div>
        )}
      </div>
      {error && <p className="text-xs text-red-400 mt-0.5">{error}</p>}
    </div>
  );
}
