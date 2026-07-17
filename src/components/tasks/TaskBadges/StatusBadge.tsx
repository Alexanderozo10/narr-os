'use client';

import { TaskStatus } from '@/types/task';
import { STATUS_CONFIG } from '@/constants/tasks';
import { cn } from '@/lib/cn';

export interface StatusBadgeProps {
  status: TaskStatus;
  showLabel?: boolean;
}

/**
 * StatusBadge Component
 * Badge para mostrar estado de la tarea
 * Diferenciación clara por color y icono
 */
export const StatusBadge = ({
  status,
  showLabel = true,
}: StatusBadgeProps) => {
  const config = STATUS_CONFIG[status];

  const statusColorMap: Record<TaskStatus, string> = {
    [TaskStatus.IDEA]: 'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-600',
    [TaskStatus.PENDING]: 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300 border border-blue-300 dark:border-blue-700',
    [TaskStatus.IN_PROGRESS]: 'bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-300 border border-amber-300 dark:border-amber-700',
    [TaskStatus.WAITING]: 'bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300 border border-purple-300 dark:border-purple-700',
    [TaskStatus.BLOCKED]: 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300 border border-red-300 dark:border-red-700',
    [TaskStatus.COMPLETED]: 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300 border border-green-300 dark:border-green-700',
    [TaskStatus.CANCELLED]: 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400 border border-gray-300 dark:border-gray-600',
    [TaskStatus.ARCHIVED]: 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400 border border-gray-300 dark:border-gray-600',
  };

  return (
    <div
      className={cn(
        'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg font-medium text-sm transition-all duration-200',
        statusColorMap[status]
      )}
      title={config.label}
    >
      <span className="text-base leading-none">{config.icon}</span>
      {showLabel && <span>{config.label}</span>}
    </div>
  );
};

export default StatusBadge;
