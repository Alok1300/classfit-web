'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Zap, Bell, LogOut, Settings, ChevronDown, Menu } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useAppStore } from '@/lib/store';
import Avatar from '@/components/ui/Avatar';

export default function DashboardNavbar() {
  const { user, userProfile, signOut } = useAuth();
  const { sidebarOpen, setSidebarOpen } = useAppStore();
  const router = useRouter();
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleSignOut = async () => {
    await signOut();
    router.push('/');
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 glass border-b border-[var(--border)] h-16">
      <div className="h-full px-6 flex items-center justify-between">
        {/* Left: Sidebar toggle + Logo */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 rounded-lg text-[var(--text-2)] hover:text-[var(--text)] hover:bg-[var(--surface-2)] transition-colors"
            aria-label="Toggle sidebar"
          >
            <Menu size={20} />
          </button>
          <Link href="/" className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
              <Zap size={14} className="text-white" />
            </div>
            <span className="font-bold text-lg gradient-text">FitAI</span>
          </Link>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-2">
          <button className="p-2 rounded-lg text-[var(--text-2)] hover:text-[var(--text)] hover:bg-[var(--surface-2)] transition-colors" aria-label="Notifications">
            <Bell size={20} />
          </button>

          {/* User dropdown */}
          <div className="relative">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-[var(--surface-2)] transition-colors"
            >
              <div className="flex items-center gap-3 cursor-pointer">
                <Avatar name={userProfile?.name ?? user?.user_metadata?.full_name ?? undefined} photoURL={userProfile?.photoURL ?? user?.user_metadata?.avatar_url ?? undefined} />
                <div className="hidden md:block">
                  <p className="text-sm font-medium">{userProfile?.name ?? user?.user_metadata?.full_name ?? 'User'}</p>
                </div>
              </div>
              <ChevronDown size={16} className="text-[var(--text-3)]" />
            </button>

            {dropdownOpen && (
              <div className="absolute right-0 top-full mt-2 w-48 bg-[var(--card)] border border-[var(--border)] rounded-xl shadow-2xl overflow-hidden animate-fade-in">
                <Link
                  href="/dashboard/settings"
                  onClick={() => setDropdownOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 text-sm text-[var(--text-2)] hover:bg-[var(--surface-2)] hover:text-[var(--text)] transition-colors no-underline"
                >
                  <Settings size={15} />
                  Settings
                </Link>
                <button
                  onClick={handleSignOut}
                  className="w-full flex items-center gap-3 px-4 py-3 text-sm text-red-400 hover:bg-red-500/10 transition-colors"
                >
                  <LogOut size={15} />
                  Sign Out
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
