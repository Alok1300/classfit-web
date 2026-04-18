'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/utils/supabase/client';
import { saveUserProfile } from '@/lib/db';
import { UserProfile } from '@/types';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import { Mail, Lock, User } from 'lucide-react';
import toast from 'react-hot-toast';
import { z } from 'zod';

const schema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email'),
  password: z.string().min(6, 'Min 6 characters'),
  confirm: z.string(),
}).refine((d) => d.password === d.confirm, {
  message: "Passwords don't match",
  path: ['confirm'],
});

export default function SignupForm() {
  const router = useRouter();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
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
      const { data, error } = await supabase.auth.signUp({
        email: form.email,
        password: form.password,
        options: {
          data: {
            full_name: form.name,
          }
        }
      });
      
      if (error) throw error;
      if (!data.user) throw new Error('No user returned');

      const profile: UserProfile = {
        uid: data.user.id,
        name: form.name,
        email: form.email,
        createdAt: new Date().toISOString(),
        profile: { age: 25, gender: 'male', height: 170, weight: 70, goal: 'maintain', activityLevel: 'moderate', diet: 'balanced' },
        stats: { bmi: 0, bmiCategory: '', tdee: 0, currentStreak: 0, longestStreak: 0 },
        settings: { notifications: true },
        onboardingComplete: false,
      };
      
      await saveUserProfile(profile);
      
      toast.success('Account created! Let\'s set up your profile.');
      router.push('/onboarding');
    } catch (err: any) {
      toast.error(err.message || 'Failed to create account. Try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <Input id="signup-name" label="Full Name" type="text" placeholder="Alex Johnson" icon={<User size={16} />}
        value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} error={errors.name} />
      <Input id="signup-email" label="Email" type="email" placeholder="you@example.com" icon={<Mail size={16} />}
        value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} error={errors.email} />
      <Input id="signup-password" label="Password" type="password" placeholder="Min 6 characters" icon={<Lock size={16} />}
        value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} error={errors.password} />
      <Input id="signup-confirm" label="Confirm Password" type="password" placeholder="Re-enter password" icon={<Lock size={16} />}
        value={form.confirm} onChange={(e) => setForm({ ...form, confirm: e.target.value })} error={errors.confirm} />
      <Button type="submit" fullWidth loading={loading} id="signup-submit-btn">
        Create Account
      </Button>
    </form>
  );
}
