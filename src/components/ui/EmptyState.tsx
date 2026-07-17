'use client';

import { ReactNode } from 'react';
import Card from './Card';
import Button from './Button';

interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: {
    label: string;
    onClick: () => void;
    icon?: ReactNode;
  };
  className?: string;
}

/**
 * EmptyState component for displaying empty lists or sections
 */
export const EmptyState = ({
  icon = '🎯',
  title,
  description,
  action,
  className = '',
}: EmptyStateProps) => {
  return (
    <Card className={`flex flex-col items-center justify-center py-12 px-6 text-center ${className}`}>
      {icon && (
        <div className="text-6xl mb-4 select-none" role="img" aria-hidden="true">
          {icon}
        </div>
      )}

      <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">{title}</h3>

      {description && <p className="text-slate-600 dark:text-slate-400 mb-6 max-w-md">{description}</p>}

      {action && (
        <Button variant="primary" size="md" onClick={action.onClick} icon={action.icon}>
          {action.label}
        </Button>
      )}
    </Card>
  );
};

export default EmptyState;
