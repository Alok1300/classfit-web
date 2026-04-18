'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Zap, Menu, X } from 'lucide-react';
import Button from '@/components/ui/Button';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass border-b border-[var(--border)]">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 text-[var(--text)] no-underline">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
            <Zap size={18} className="text-white" />
          </div>
          <span className="text-xl font-bold gradient-text">FitAI</span>
        </Link>

        {/* Nav links */}
        <nav className="hidden md:flex items-center gap-8">
          {['Features', 'How it works', 'Testimonials'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(/\s+/g, '-')}`}
              className="text-sm text-[var(--text-2)] hover:text-[var(--text)] transition-colors no-underline"
            >
              {item}
            </a>
          ))}
        </nav>

        {/* CTA button */}
        <div className="hidden md:flex items-center gap-3">
          <Link href="/dashboard">
            <Button size="sm">⚡ Go to Dashboard</Button>
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2 text-[var(--text-2)] hover:text-[var(--text)] transition-colors"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="md:hidden border-t border-[var(--border)] bg-[var(--bg-2)] px-6 py-4 flex flex-col gap-4 animate-fade-in">
          {['Features', 'How it works', 'Testimonials'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(/\s+/g, '-')}`}
              onClick={() => setOpen(false)}
              className="text-sm text-[var(--text-2)] hover:text-[var(--text)] transition-colors no-underline"
            >
              {item}
            </a>
          ))}
          <div className="pt-2 border-t border-[var(--border)]">
            <Link href="/dashboard" onClick={() => setOpen(false)}>
              <Button fullWidth>⚡ Go to Dashboard</Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
