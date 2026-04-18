'use client';

import { useAuth } from '@/context/AuthContext';
import { Globe } from 'lucide-react';
import Button from '@/components/ui/Button';
import { useState } from 'react';
import toast from 'react-hot-toast';

export default function GoogleButton() {
  const { signInWithGoogle } = useAuth();
  const [loading, setLoading] = useState(false);

  const handleClick = async () => {
    setLoading(true);
    try {
      await signInWithGoogle();
    } catch (err: any) {
      console.error('Google sign-in error:', err);
      if (err?.code === 'auth/invalid-api-key') {
        toast.error('Firebase configuration is missing or invalid. Check .env.local');
      } else if (err?.message) {
        toast.error(err.message.replace('Firebase: ', ''));
      } else {
        toast.error('Google sign-in failed. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Button
      variant="outline"
      fullWidth
      loading={loading}
      onClick={handleClick}
      icon={<Globe size={18} />}
      id="google-signin-btn"
    >
      Continue with Google
    </Button>
  );
}
