'use client';

import { TaskPriority } from '@/types/task';
import { PRIORITY_CONFIG } from '@/constants/tasks';
import { cn } from '@/lib/cn';

export interface PriorityBadgeProps {
  priority: TaskPriority;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
}

/**
 * PriorityBadge Component
 * Badge elegante para mostrar prioridad de tarea
 * Usa emojis + color para máxima claridad
 */
export const PriorityBadge = ({
  priority,
  size = 'md',
  showLabel = true,
}: PriorityBadgeProps) => {
  const config = PRIORITY_CONFIG[priority];

  const sizeClasses = {
    sm: 'px-2 py-0.5 text-xs gap-1',
    md: 'px-2.5 py-1 text-sm gap-1.5',
    lg: 'px-3 py-1.5 text-base gap-2',
  };

  return (
    <div
      className={cn(
        'inline-flex items-center font-semibold rounded-lg transition-all duration-200',
        'border',
        sizeClasses[size]
      )}
      style={{
        backgroundColor: `${config.bgColor}`,
        borderColor: config.color,
        color: config.color,
      }}
      title={config.label}
    >
      <span className="text-base leading-none">{config.icon}</span>
      {showLabel && <span className="font-medium">{config.label}</span>}
    </div>
  );
};

export default PriorityBadge;
