'use client';

import { TaskCategory } from '@/types/task';
import { CATEGORY_CONFIG } from '@/constants/tasks';
import { cn } from '@/lib/cn';

export interface CategoryChipProps {
  category: TaskCategory;
  showLabel?: boolean;
  size?: 'sm' | 'md';
}

/**
 * CategoryChip Component
 * Chip moderno para mostrar categoría de tarea
 * Usa colores distintivos por categoría
 */
export const CategoryChip = ({
  category,
  showLabel = true,
  size = 'md',
}: CategoryChipProps) => {
  const config = CATEGORY_CONFIG[category];

  const sizeClasses = {
    sm: 'px-2 py-0.5 text-xs gap-1',
    md: 'px-2.5 py-1 text-sm gap-1.5',
  };

  return (
    <div
      className={cn(
        'inline-flex items-center font-medium rounded-full transition-all duration-200',
        'border',
        sizeClasses[size]
      )}
      style={{
        backgroundColor: `${config.bgColor}20`,
        borderColor: config.color,
        color: config.color,
      }}
      title={config.label}
    >
      <span className="text-base leading-none">{config.icon}</span>
      {showLabel && <span className="font-semibold">{config.label}</span>}
    </div>
  );
};

export default CategoryChip;
