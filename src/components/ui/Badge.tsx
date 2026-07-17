'use client';

import { ReactNode } from 'react';

type BadgeVariant = 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'neutral';
type BadgeSize = 'sm' | 'md' | 'lg';

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  size?: BadgeSize;
  icon?: ReactNode;
  className?: string;
}

const variantClasses: Record<BadgeVariant, string> = {
  primary: 'bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300',
  secondary: 'bg-secondary-100 dark:bg-secondary-900 text-secondary-700 dark:text-secondary-300',
  success: 'bg-success-50 dark:bg-success-900 text-success-700 dark:text-success-300',
  warning: 'bg-warning-50 dark:bg-warning-900 text-warning-700 dark:text-warning-300',
  error: 'bg-error-50 dark:bg-error-900 text-error-700 dark:text-error-300',
  neutral: 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300',
};

const sizeClasses: Record<BadgeSize, string> = {
  sm: 'px-2 py-0.5 text-xs font-medium',
  md: 'px-2.5 py-1 text-sm font-medium',
  lg: 'px-3 py-1.5 text-base font-semibold',
};

/**
 * Badge component for status indicators and labels
 */
export const Badge = ({
  children,
  variant = 'primary',
  size = 'md',
  icon,
  className = '',
}: BadgeProps) => {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full font-medium transition-colors duration-250 ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
    >
      {icon && <span className="flex-shrink-0">{icon}</span>}
      {children}
    </span>
  );
};

export default Badge;
