'use client';

import { AlertCircle, Clock } from 'lucide-react';
import { TaskStatus } from '@/types/task';
import { cn } from '@/lib/cn';

interface DueDateBadgeProps {
  due_date?: Date | string;
  status?: TaskStatus;
  showIcon?: boolean;
}

/**
 * DueDateBadge Component
 * Muestra fecha de vencimiento con indicador visual de urgencia
 * Rojo si está vencida, ámbar si está próxima, azul si está lejana
 */
export const DueDateBadge = ({
  due_date,
  status,
  showIcon = true,
}: DueDateBadgeProps) => {
  if (!due_date) return null;

  const due = new Date(due_date);
  const now = new Date();
  const diffMs = due.getTime() - now.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  const isCompleted = status === 'completed';
  const isOverdue = diffDays < 0 && !isCompleted;
  const isUrgent = diffDays <= 1 && diffDays >= 0 && !isCompleted;

  // Format date
  const options: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric' };
  const formattedDate = new Intl.DateTimeFormat('es-ES', options).format(due);

  let bgColor = 'bg-blue-100 dark:bg-blue-900';
  let textColor = 'text-blue-700 dark:text-blue-300';
  let borderColor = 'border-blue-300 dark:border-blue-700';
  let icon = <Clock size={14} />;

  if (isOverdue) {
    bgColor = 'bg-red-100 dark:bg-red-900';
    textColor = 'text-red-700 dark:text-red-300';
    borderColor = 'border-red-300 dark:border-red-700';
    icon = <AlertCircle size={14} />;
  } else if (isUrgent) {
    bgColor = 'bg-amber-100 dark:bg-amber-900';
    textColor = 'text-amber-700 dark:text-amber-300';
    borderColor = 'border-amber-300 dark:border-amber-700';
    icon = <AlertCircle size={14} />;
  }

  return (
    <div
      className={cn(
        'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg font-medium text-sm transition-all duration-200 border',
        bgColor,
        textColor,
        borderColor
      )}
      title={`Vence: ${due.toLocaleDateString()}`}
    >
      {showIcon && icon}
      <span>{formattedDate}</span>
    </div>
  );
};

export default DueDateBadge;
