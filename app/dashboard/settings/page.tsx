'use client';

import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { updateUserProfile } from '@/lib/db';
import { createClient } from '@/utils/supabase/client';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import Modal from '@/components/ui/Modal';
import Avatar from '@/components/ui/Avatar';
import { Settings, Bell, Trash2, Save } from 'lucide-react';
import { UserProfile } from '@/types';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';

const goals = [
  { value: 'lose_weight', label: 'Lose Weight' },
  { value: 'build_muscle', label: 'Build Muscle' },
  { value: 'maintain', label: 'Stay Fit' },
  { value: 'improve_endurance', label: 'Improve Endurance' },
];

const diets = [
  { value: 'balanced', label: 'Balanced' },
  { value: 'vegetarian', label: 'Vegetarian' },
  { value: 'vegan', label: 'Vegan' },
  { value: 'keto', label: 'Keto' },
  { value: 'paleo', label: 'Paleo' },
];

export default function SettingsPage() {
  const { user, userProfile } = useAuth();
  const router = useRouter();
  const [name, setName] = useState(userProfile?.name ?? '');
  const [notifications, setNotifications] = useState(userProfile?.settings?.notifications ?? true);
  const [goal, setGoal] = useState(userProfile?.profile?.goal ?? 'maintain');
  const [diet, setDiet] = useState(userProfile?.profile?.diet ?? 'balanced');
  const [saving, setSaving] = useState(false);
  const [deleteModal, setDeleteModal] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const supabase = createClient();

  const handleSave = async () => {
    setSaving(true);
    try {
      await updateUserProfile(user.id, {
        name,
        'settings.notifications': notifications,
        'profile.goal': goal,
        'profile.diet': diet,
      } as Partial<UserProfile>);
      toast.success('Settings saved! ✅');
    } catch {
      toast.error('Failed to save settings');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!user) return;
    setDeleting(true);
    try {
      // Supabase Edge Functions or admin API is typically needed to fully delete a user
      // For the client side, we can delete the profile from `users` table, which requires RLS handling
      await supabase.from('users').delete().eq('id', user.id);
      await supabase.auth.signOut();
      toast.success('Account deactivated');
      window.location.href = '/';
    } catch {
      toast.error('Failed to disable account.');
    } finally {
      setDeleting(false);
      setDeleteModal(false);
    }
  };

  return (
    <div className="flex flex-col gap-8 animate-fade-in max-w-2xl">
      <div>
        <h1 className="text-3xl font-bold text-[var(--text)] flex items-center gap-3">
          <Settings size={28} className="text-[var(--text-2)]" />
          Settings
        </h1>
        <p className="text-[var(--text-2)] mt-1">Manage your profile and preferences</p>
      </div>

      {/* Profile */}
      <div className="glass-card p-6 flex flex-col gap-5">
        <div className="flex items-center gap-4">
          <Avatar name={userProfile?.name ?? user?.user_metadata?.full_name ?? undefined} photoURL={userProfile?.photoURL ?? user?.user_metadata?.avatar_url ?? undefined} size="lg" />
          <div>
            <p className="font-semibold text-[var(--text)]">{userProfile?.name ?? user?.user_metadata?.full_name ?? 'User'}</p>
            <p className="text-sm text-[var(--text-3)]">{user?.email}</p>
          </div>
        </div>
        <Input id="settings-name" label="Display Name" value={name} onChange={(e) => setName(e.target.value)} />
      </div>

      {/* Fitness Preferences */}
      <div className="glass-card p-6 flex flex-col gap-5">
        <h2 className="font-semibold text-[var(--text)]">Fitness Preferences</h2>

        <div>
          <label className="text-sm font-medium text-[var(--text-2)] block mb-2">Fitness Goal</label>
          <div className="grid grid-cols-2 gap-2">
            {goals.map((g) => (
              <button key={g.value} onClick={() => setGoal(g.value as UserProfile['profile']['goal'])}
                className={`py-2.5 px-4 rounded-xl border text-sm font-medium transition-all ${goal === g.value ? 'border-[var(--accent)] bg-[rgba(59,130,246,0.1)] text-[var(--accent-2)]' : 'border-[var(--border)] text-[var(--text-2)]'}`}>
                {g.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="text-sm font-medium text-[var(--text-2)] block mb-2">Diet Preference</label>
          <div className="grid grid-cols-3 gap-2">
            {diets.map((d) => (
              <button key={d.value} onClick={() => setDiet(d.value as UserProfile['profile']['diet'])}
                className={`py-2.5 px-3 rounded-xl border text-sm font-medium transition-all ${diet === d.value ? 'border-[var(--accent)] bg-[rgba(59,130,246,0.1)] text-[var(--accent-2)]' : 'border-[var(--border)] text-[var(--text-2)]'}`}>
                {d.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Notifications */}
      <div className="glass-card p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Bell size={18} className="text-[var(--text-2)]" />
            <div>
              <p className="font-medium text-[var(--text)]">Notifications</p>
              <p className="text-xs text-[var(--text-3)]">Receive workout reminders and tips</p>
            </div>
          </div>
          <button
            onClick={() => setNotifications(!notifications)}
            className={`w-12 h-6 rounded-full transition-colors relative ${notifications ? 'bg-[var(--accent)]' : 'bg-[var(--surface-2)]'}`}
            id="notifications-toggle"
          >
            <div className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-all ${notifications ? 'left-6' : 'left-0.5'}`} />
          </button>
        </div>
      </div>

      <Button onClick={handleSave} loading={saving} icon={<Save size={16} />} id="save-settings-btn">
        Save Changes
      </Button>

      {/* Danger zone — only for real users */}
      {user?.email !== 'demo@fitai.com' && (
        <div className="glass-card p-6 border-red-500/20">
          <h2 className="font-semibold text-red-400 mb-2">Danger Zone</h2>
          <p className="text-sm text-[var(--text-3)] mb-4">Permanently delete your account and all data.</p>
          <Button variant="danger" icon={<Trash2 size={16} />} onClick={() => setDeleteModal(true)} id="delete-account-btn">
            Delete Account
          </Button>
        </div>
      )}

      <Modal open={deleteModal} onClose={() => setDeleteModal(false)} title="Delete Account?">
        <p className="text-sm text-[var(--text-2)] mb-6">
          This action is irreversible. All your data, workouts, and progress will be permanently deleted.
        </p>
        <div className="flex gap-3">
          <Button variant="outline" onClick={() => setDeleteModal(false)} fullWidth>Cancel</Button>
          <Button variant="danger" onClick={handleDelete} loading={deleting} fullWidth id="confirm-delete-btn">
            Yes, Delete
          </Button>
        </div>
      </Modal>
    </div>
  );
}
