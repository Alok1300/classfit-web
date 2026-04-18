'use client';

import { useState, useEffect } from 'react';
import { Sparkles, RefreshCw } from 'lucide-react';
import Skeleton from '@/components/ui/Skeleton';

interface AITipCardProps {
  tip?: string;
  loading?: boolean;
  onRefresh?: () => void;
}

export default function AITipCard({ tip, loading = false, onRefresh }: AITipCardProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (tip) setVisible(true);
  }, [tip]);

  return (
    <div className="glass-card p-6 relative overflow-hidden">
      {/* Glow accent */}
      <div className="absolute top-0 right-0 w-40 h-40 bg-purple-600/10 rounded-full blur-2xl pointer-events-none" />

      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-purple-500/20 to-blue-500/20 border border-purple-500/20 flex items-center justify-center">
            <Sparkles size={16} className="text-purple-400" />
          </div>
          <div>
            <p className="font-semibold text-[var(--text)] text-sm">AI Daily Tip</p>
            <p className="text-xs text-[var(--text-3)]">Powered by GPT-4o</p>
          </div>
        </div>
        {onRefresh && (
          <button
            onClick={onRefresh}
            className="p-2 rounded-lg text-[var(--text-3)] hover:text-[var(--text)] hover:bg-[var(--surface-2)] transition-colors"
            aria-label="Refresh tip"
          >
            <RefreshCw size={15} />
          </button>
        )}
      </div>

      {loading ? (
        <Skeleton lines={3} />
      ) : (
        <p className={`text-sm text-[var(--text-2)] leading-relaxed italic transition-opacity duration-500 ${visible ? 'opacity-100' : 'opacity-0'}`}>
          &ldquo;{tip ?? 'Stay consistent — small daily improvements lead to stunning results over time.'}&rdquo;
        </p>
      )}
    </div>
  );
}
