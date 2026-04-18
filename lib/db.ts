import { DailyLog, MealPlan, UserProfile, WeightEntry, WorkoutPlan } from '@/types';

const GUEST_ID = 'guest-demo-user';

// ── localStorage helpers ──────────────────────────────────────────────────────
function localGet<T>(key: string): T | null {
  if (typeof window === 'undefined') return null;
  try { return JSON.parse(localStorage.getItem(key) ?? 'null'); } catch { return null; }
}
function localSet<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(key, JSON.stringify(value));
}

// ── User Profile ──────────────────────────────────────────────────────────────
export const saveUserProfile = async (profile: UserProfile): Promise<void> => {
  if (profile.uid === GUEST_ID || !isRealUser(profile.uid)) {
    localSet('fitai_guest_profile', profile);
    return;
  }
  const { createClient } = await import('@/utils/supabase/client');
  const supabase = createClient();
  const { error } = await supabase.from('users').insert([{
    id: profile.uid, name: profile.name, email: profile.email,
    photo_url: profile.photoURL, created_at: profile.createdAt,
    profile: profile.profile, stats: profile.stats, settings: profile.settings,
    ai_cache: profile.aiCache, onboarding_complete: profile.onboardingComplete,
  }]);
  if (error) throw error;
};

export const getUserProfile = async (uid: string): Promise<UserProfile | null> => {
  if (uid === GUEST_ID || !isRealUser(uid)) {
    return localGet<UserProfile>('fitai_guest_profile');
  }
  const { createClient } = await import('@/utils/supabase/client');
  const supabase = createClient();
  const { data, error } = await supabase.from('users').select('*').eq('id', uid).single();
  if (error || !data) return null;
  return {
    uid: data.id, name: data.name, email: data.email, photoURL: data.photo_url,
    createdAt: data.created_at, profile: data.profile, stats: data.stats,
    settings: data.settings, aiCache: data.ai_cache, onboardingComplete: data.onboarding_complete,
  };
};

export const updateUserProfile = async (uid: string, data: Partial<UserProfile>): Promise<void> => {
  if (uid === GUEST_ID || !isRealUser(uid)) {
    const existing = localGet<UserProfile>('fitai_guest_profile') ?? {} as UserProfile;
    const updated = { ...existing };
    for (const [key, value] of Object.entries(data)) {
      if (key.includes('.')) {
        const [obj, prop] = key.split('.');
        (updated as any)[obj] = { ...(updated as any)[obj], [prop]: value };
      } else {
        (updated as any)[key] = value;
      }
    }
    localSet('fitai_guest_profile', updated);
    return;
  }
  const { createClient } = await import('@/utils/supabase/client');
  const supabase = createClient();
  const existing = await getUserProfile(uid);
  if (!existing) return;
  const merged = { ...existing };
  for (const [key, value] of Object.entries(data)) {
    if (key.includes('.')) {
      const [obj, prop] = key.split('.');
      (merged as any)[obj] = { ...(merged as any)[obj], [prop]: value };
    } else {
      (merged as any)[key] = value;
    }
  }
  await supabase.from('users').update({
    name: merged.name, photo_url: merged.photoURL, profile: merged.profile,
    stats: merged.stats, settings: merged.settings, ai_cache: merged.aiCache,
    onboarding_complete: merged.onboardingComplete,
  }).eq('id', uid);
};

// ── Daily Log ─────────────────────────────────────────────────────────────────
export const saveDailyLog = async (uid: string, log: DailyLog): Promise<void> => {
  if (uid === GUEST_ID || !isRealUser(uid)) {
    const logs = localGet<Record<string, DailyLog>>('fitai_daily_logs') ?? {};
    logs[log.date] = log;
    localSet('fitai_daily_logs', logs);
    return;
  }
  const { createClient } = await import('@/utils/supabase/client');
  const supabase = createClient();
  await supabase.from('daily_logs').upsert({
    user_id: uid, date: log.date, calories_consumed: log.caloriesConsumed,
    calories_burned: log.caloriesBurned, steps: log.steps,
    water_intake: log.waterIntake, workout_completed: log.workoutCompleted,
  }, { onConflict: 'user_id, date' });
};

export const getDailyLog = async (uid: string, date: string): Promise<DailyLog | null> => {
  if (uid === GUEST_ID || !isRealUser(uid)) {
    const logs = localGet<Record<string, DailyLog>>('fitai_daily_logs') ?? {};
    return logs[date] ?? null;
  }
  const { createClient } = await import('@/utils/supabase/client');
  const supabase = createClient();
  const { data, error } = await supabase.from('daily_logs').select('*')
    .eq('user_id', uid).eq('date', date).single();
  if (error || !data) return null;
  return {
    date: data.date, caloriesConsumed: data.calories_consumed,
    caloriesBurned: data.calories_burned, steps: data.steps,
    waterIntake: data.water_intake, workoutCompleted: data.workout_completed,
  };
};

// ── Weight Log ────────────────────────────────────────────────────────────────
export const addWeightEntry = async (uid: string, entry: Omit<WeightEntry, 'id'>): Promise<string> => {
  if (uid === GUEST_ID || !isRealUser(uid)) {
    const id = `local-${Date.now()}`;
    const entries = localGet<WeightEntry[]>('fitai_weight_log') ?? [];
    entries.push({ ...entry, id });
    localSet('fitai_weight_log', entries);
    return id;
  }
  const { createClient } = await import('@/utils/supabase/client');
  const supabase = createClient();
  const { data, error } = await supabase.from('weight_logs')
    .insert([{ user_id: uid, date: entry.date, weight: entry.weight }])
    .select('id').single();
  if (error || !data) throw new Error('Failed to insert weight entry');
  return data.id;
};

export const getWeightLog = async (uid: string): Promise<WeightEntry[]> => {
  if (uid === GUEST_ID || !isRealUser(uid)) {
    return localGet<WeightEntry[]>('fitai_weight_log') ?? [];
  }
  const { createClient } = await import('@/utils/supabase/client');
  const supabase = createClient();
  const { data, error } = await supabase.from('weight_logs')
    .select('id, date, weight').eq('user_id', uid).order('date', { ascending: true });
  if (error || !data) return [];
  return data.map((d) => ({ id: d.id, date: d.date, weight: d.weight }));
};

// ── AI Cache helpers ──────────────────────────────────────────────────────────
export const cacheWorkoutPlan = async (uid: string, plan: WorkoutPlan) => {
  await updateUserProfile(uid, { 'aiCache.workoutPlan': plan } as any);
};

export const cacheMealPlan = async (uid: string, plan: MealPlan) => {
  await updateUserProfile(uid, { 'aiCache.mealPlan': plan } as any);
};

export const cacheDailyTip = async (uid: string, tip: string) => {
  await updateUserProfile(uid, {
    'aiCache.dailyTip': tip,
    'aiCache.tipDate': new Date().toISOString().split('T')[0],
  } as any);
};

// ── Utility ───────────────────────────────────────────────────────────────────
function isRealUser(uid: string): boolean {
  return uid !== GUEST_ID && uid.length > 10 && !uid.startsWith('guest-');
}
