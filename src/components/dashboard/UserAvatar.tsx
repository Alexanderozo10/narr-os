/**
 * @file UserAvatar.tsx
 * @description Avatar del usuario con iniciales.
 */

'use client';

import { useAuth } from '@/hooks/useAuth';

interface UserAvatarProps {
  size?: 'sm' | 'md' | 'lg';
  onClick?: () => void;
  className?: string;
}

const sizeStyles = {
  sm: 'w-8 h-8 text-xs',
  md: 'w-10 h-10 text-sm',
  lg: 'w-12 h-12 text-base',
};

/**
 * UserAvatar - Muestra avatar del usuario actual
 */
export function UserAvatar({ size = 'md', onClick, className }: UserAvatarProps) {
  const { user } = useAuth();

  const getInitials = (email?: string) => {
    if (!email) return 'NA';
    return email
      .split('@')[0]
      .split('.')
      .map((part) => part[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <button
      onClick={onClick}
      className={`${sizeStyles[size]} rounded-full bg-gradient-to-br from-primary-500 to-secondary-500 text-white font-semibold flex items-center justify-center hover:shadow-lg transition-all ${className}`}
    >
      {getInitials(user?.email)}
    </button>
  );
}
