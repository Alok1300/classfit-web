'use client';

interface AvatarProps {
  name?: string;
  photoURL?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

const sizeMap = {
  sm: 'w-8 h-8 text-xs',
  md: 'w-10 h-10 text-sm',
  lg: 'w-12 h-12 text-base',
  xl: 'w-16 h-16 text-xl',
};

function getInitials(name?: string) {
  if (!name) return 'U';
  return name.split(' ').map((n) => n[0]).slice(0, 2).join('').toUpperCase();
}

export default function Avatar({ name, photoURL, size = 'md' }: AvatarProps) {
  if (photoURL) {
    return (
      <img
        src={photoURL}
        alt={name ?? 'User'}
        className={`${sizeMap[size]} rounded-full object-cover ring-2 ring-[var(--border)]`}
      />
    );
  }

  return (
    <div
      className={`
        ${sizeMap[size]} rounded-full flex items-center justify-center
        bg-gradient-to-br from-blue-500 to-purple-600
        text-white font-semibold ring-2 ring-[var(--border)]
      `}
    >
      {getInitials(name)}
    </div>
  );
}
