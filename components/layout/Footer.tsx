'use client';

import Link from 'next/link';
import { Zap, Share2, Code, Camera } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--bg-2)] mt-24">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4 no-underline">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                <Zap size={18} className="text-white" />
              </div>
              <span className="text-xl font-bold gradient-text">FitAI</span>
            </Link>
            <p className="text-sm text-[var(--text-3)] leading-relaxed">
              Your AI-powered fitness companion. Smarter workouts, better nutrition, real results.
            </p>
            <div className="flex gap-4 mt-6">
              {[Share2, Camera, Code].map((Icon, i) => (
                <button
                  key={i}
                  className="w-9 h-9 rounded-lg bg-[var(--surface)] border border-[var(--border)] flex items-center justify-center text-[var(--text-3)] hover:text-[var(--accent)] hover:border-[var(--accent)] transition-colors"
                >
                  <Icon size={16} />
                </button>
              ))}
            </div>
          </div>

          {/* Links */}
          {[
            { title: 'Product', links: ['Features', 'How it Works', 'Pricing', 'Changelog'] },
            { title: 'Company', links: ['About', 'Blog', 'Careers', 'Contact'] },
            { title: 'Legal', links: ['Privacy Policy', 'Terms of Service', 'Cookie Policy'] },
          ].map(({ title, links }) => (
            <div key={title}>
              <h4 className="text-sm font-semibold text-[var(--text)] mb-4">{title}</h4>
              <ul className="flex flex-col gap-3">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-[var(--text-3)] hover:text-[var(--text-2)] transition-colors no-underline">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-[var(--border)] mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-[var(--text-3)]">
            © {new Date().getFullYear()} FitAI. All rights reserved.
          </p>
          <p className="text-sm text-[var(--text-3)]">
            Built with ❤️ and AI
          </p>
        </div>
      </div>
    </footer>
  );
}
