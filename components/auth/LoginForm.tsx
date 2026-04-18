'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/utils/supabase/client';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import { Mail, Lock } from 'lucide-react';
import toast from 'react-hot-toast';
import { z } from 'zod';

const schema = z.object({
  email: z.string().email('Invalid email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export default function LoginForm() {
  const router = useRouter();
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const supabase = createClient();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = schema.safeParse(form);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.issues.forEach((err) => {
        if (err.path[0]) fieldErrors[err.path[0] as string] = err.message;
      });
      setErrors(fieldErrors);
      return;
    }
    setErrors({});
    setLoading(true);
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: form.email,
        password: form.password,
      });

      if (error) throw error;

      toast.success('Welcome back!');
      router.push('/dashboard');
    } catch (err: any) {
      toast.error(err.message || 'Invalid email or password.');
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async () => {
    if (!form.email) { toast.error('Enter your email first.'); return; }
    const { error } = await supabase.auth.resetPasswordForEmail(form.email, {
      redirectTo: `${window.location.origin}/dashboard/settings`,
    });
    if (error) {
       toast.error(error.message);
    } else {
       toast.success('Password reset email sent!');
    }
  };

  const handleDemoLogin = async () => {
    toast.success('Accessing as Test User...', { icon: '🚀' });
    router.push('/dashboard');
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <Input
        id="login-email"
        label="Email"
        type="email"
        placeholder="you@example.com"
        icon={<Mail size={16} />}
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
        error={errors.email}
      />
      <div>
        <Input
          id="login-password"
          label="Password"
          type="password"
          placeholder="••••••••"
          icon={<Lock size={16} />}
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          error={errors.password}
        />
        <button
          type="button"
          onClick={handleForgotPassword}
          className="text-xs text-[var(--accent-2)] hover:underline mt-1.5 ml-auto block"
        >
          Forgot password?
        </button>
      </div>
      <Button type="submit" fullWidth loading={loading} id="login-submit-btn">
        Sign In
      </Button>
      <div className="relative flex items-center py-2">
        <div className="flex-grow border-t border-[var(--border)]"></div>
        <span className="flex-shrink-0 mx-4 text-xs text-[var(--text-3)] font-medium uppercase tracking-wider">or</span>
        <div className="flex-grow border-t border-[var(--border)]"></div>
      </div>
      <Button type="button" variant="outline" fullWidth onClick={handleDemoLogin} loading={loading} id="demo-login-btn">
        Access as Test User
      </Button>
    </form>
  );
}
