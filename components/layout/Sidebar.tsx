'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Dumbbell,
  Salad,
  TrendingUp,
  Settings,
  Zap,
} from 'lucide-react';
import { useAppStore } from '@/lib/store';

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/dashboard/workout', label: 'Workouts', icon: Dumbbell },
  { href: '/dashboard/diet', label: 'Diet Plan', icon: Salad },
  { href: '/dashboard/progress', label: 'Progress', icon: TrendingUp },
  { href: '/dashboard/settings', label: 'Settings', icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { sidebarOpen } = useAppStore();

  return (
    <>
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/50 z-30 lg:hidden" />
      )}

      <aside
        className={`
          fixed left-0 top-16 bottom-0 z-30
          flex flex-col
          bg-[var(--bg-2)] border-r border-[var(--border)]
          transition-all duration-300 ease-in-out
          ${sidebarOpen ? 'w-56 translate-x-0' : 'w-0 lg:w-16 -translate-x-full lg:translate-x-0'}
          overflow-hidden
        `}
      >
        <div className="flex flex-col gap-1 p-3 flex-1 overflow-y-auto mt-2">
          {navItems.map(({ href, label, icon: Icon }) => {
            const isActive = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={`sidebar-link ${isActive ? 'active' : ''}`}
              >
                <Icon size={18} className="shrink-0" />
                <span className={`truncate ${!sidebarOpen ? 'lg:hidden' : ''}`}>{label}</span>
              </Link>
            );
          })}
        </div>

        {/* Bottom branding */}
        <div className={`p-4 border-t border-[var(--border)] ${!sidebarOpen ? 'lg:hidden' : ''}`}>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shrink-0">
              <Zap size={12} className="text-white" />
            </div>
            <div>
              <p className="text-xs font-semibold text-[var(--text)]">FitAI Pro</p>
              <p className="text-xs text-[var(--text-3)]">AI-Powered Plan</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
