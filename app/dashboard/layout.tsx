'use client';

import { ReactNode } from 'react';
import DashboardNavbar from '@/components/layout/DashboardNavbar';
import Sidebar from '@/components/layout/Sidebar';
import { useAppStore } from '@/lib/store';

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const { sidebarOpen } = useAppStore();

  return (
    <div className="min-h-screen bg-[var(--bg)]">
      <DashboardNavbar />
      <Sidebar />

      <main
        className={`
          pt-16 min-h-screen transition-all duration-300
          ${sidebarOpen ? 'lg:pl-56' : 'lg:pl-16'}
        `}
      >
        <div className="p-6 max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
