import type { Metadata } from 'next';
import './globals.css';
import { AuthProvider } from '@/context/AuthContext';
import { Toaster } from 'react-hot-toast';

export const metadata: Metadata = {
  title: 'FitAI — AI-Powered Fitness Platform',
  description: 'Transform your body with personalized AI workout plans, smart meal planning, and real-time progress tracking.',
  keywords: ['fitness', 'AI workout', 'meal plan', 'TDEE calculator', 'personal trainer AI'],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          {children}
          <Toaster
            position="top-right"
            toastOptions={{
              style: {
                background: '#141d2e',
                color: '#f1f5f9',
                border: '1px solid rgba(99,170,255,0.15)',
                borderRadius: '12px',
                fontSize: '14px',
              },
              success: { iconTheme: { primary: '#22c55e', secondary: '#141d2e' } },
              error: { iconTheme: { primary: '#ef4444', secondary: '#141d2e' } },
            }}
          />
        </AuthProvider>
      </body>
    </html>
  );
}
