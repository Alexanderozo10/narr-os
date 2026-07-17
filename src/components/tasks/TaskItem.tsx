/**
 * @file TaskItem.tsx
 * @description Ítem de tarea compacto para listas
 * Versión minimalista de TaskCard optimizada para listas largas
 */

'use client';

import { memo, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Task, TaskStatus } from '@/types/task';
import { PRIORITY_CONFIG, STATUS_CONFIG } from '@/constants/tasks';
import { cn } from '@/lib/cn';
import { Star, Check, MoreVertical, AlertCircle } from 'lucide-react';

interface TaskItemProps {
  task: Task;
  isSelected?: boolean;
  isDragging?: boolean;
  isLoading?: boolean;
  onSelect?: (taskId: string) => void;
  onComplete?: (taskId: string) => void;
  onDelete?: (taskId: string) => void;
  onEdit?: (taskId: string) => void;
  onToggleFavorite?: (taskId: string) => void;
  onClick?: (taskId: string) => void;
  onMenuClick?: (taskId: string) => void;
  showCheckbox?: boolean;
}

/**
 * TaskItem Component
 * Ítem compacto para mostrar en listas
 * - Una línea de información
 * - Indicadores visuales mínimos
 * - Acciones rápidas en hover
 */
export const TaskItem = memo(
  ({
    task,
    isSelected = false,
    isDragging = false,
    isLoading = false,
    onSelect,
    onComplete,
    onDelete,
    onEdit,
    onToggleFavorite,
    onClick,
    onMenuClick,
    showCheckbox = true,
  }: TaskItemProps) => {
    const priorityConfig = PRIORITY_CONFIG[task.priority];
    const isCompleted = task.status === TaskStatus.COMPLETED;
    const isOverdue =
      task.due_date && new Date(task.due_date) < new Date() && !isCompleted;

    const due_dateText = useMemo(() => {
      if (!task.due_date) return null;
      const date = new Date(task.due_date);
      const options: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short' };
      return new Intl.DateTimeFormat('es-ES', options).format(date);
    }, [task.due_date]);

    const handleSelectClick = (e: React.MouseEvent) => {
      e.stopPropagation();
      onSelect?.(task.id);
    };

    const handleCompleteClick = (e: React.MouseEvent) => {
      e.stopPropagation();
      onComplete?.(task.id);
    };

    const handleFavoriteClick = (e: React.MouseEvent) => {
      e.stopPropagation();
      onToggleFavorite?.(task.id);
    };

    const handleMenuClick = (e: React.MouseEvent) => {
      e.stopPropagation();
      onMenuClick?.(task.id);
    };

    const handleRowClick = () => {
      onClick?.(task.id);
    };

    return (
      <motion.div
        layout
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 20 }}
        transition={{ duration: 0.15 }}
        onClick={handleRowClick}
        className={cn(
          'group flex items-center gap-3 rounded-lg border px-4 py-3 transition-all duration-150',
          isSelected
            ? 'border-primary-500 bg-primary-50 dark:border-primary-400 dark:bg-primary-950'
            : 'border-gray-100 hover:border-gray-300 hover:bg-gray-50 dark:border-slate-700 dark:hover:border-slate-600 dark:hover:bg-slate-800/50',
          isDragging && 'opacity-50',
          isCompleted && 'opacity-60',
          isLoading && 'pointer-events-none'
        )}
        role="button"
        tabIndex={0}
        aria-label={`Tarea: ${task.title}`}
        aria-selected={isSelected}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            handleRowClick();
          }
        }}
      >
        {/* Checkbox */}
        {showCheckbox && (
          <input
            type="checkbox"
            checked={isSelected}
            onChange={handleSelectClick}
            className="h-5 w-5 cursor-pointer rounded border-gray-300 accent-primary-500 dark:border-slate-600"
            aria-label="Seleccionar tarea"
          />
        )}

        {/* Priority Indicator */}
        <div
          className="flex-shrink-0 text-lg"
          title={priorityConfig.label}
          aria-hidden="true"
        >
          {priorityConfig.icon}
        </div>

        {/* Completion Circle - clicable */}
        <button
          onClick={handleCompleteClick}
          disabled={isLoading}
          className={cn(
            'flex-shrink-0 h-5 w-5 rounded-full border-2 flex items-center justify-center transition-all',
            isCompleted
              ? 'border-green-500 bg-green-500 text-white'
              : 'border-gray-300 hover:border-green-500 dark:border-slate-600 dark:hover:border-green-500'
          )}
          aria-label="Completar tarea"
          title="Completar"
        >
          {isCompleted && <Check size={14} />}
        </button>

        {/* Title & Info - Main content */}
        <div className="min-w-0 flex-1">
          <div className="flex flex-col gap-1">
            <p
              className={cn(
                'text-sm font-medium leading-tight truncate',
                isCompleted && 'line-through text-gray-500 dark:text-gray-400',
                !isCompleted && 'text-gray-900 dark:text-white'
              )}
            >
              {task.title}
            </p>

            {/* Meta Info */}
            <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
              {/* Overdue Indicator */}
              {isOverdue && (
                <span className="flex items-center gap-1 text-red-600 dark:text-red-400">
                  <AlertCircle size={12} />
                  Vencida
                </span>
              )}

              {/* Due Date */}
              {due_dateText && !isOverdue && (
                <span className="flex items-center gap-1">
                  📅 {due_dateText}
                </span>
              )}

              {/* Category */}
              <span className="rounded bg-gray-200 px-1.5 py-0.5 dark:bg-slate-700">
                {task.category}
              </span>
            </div>
          </div>
        </div>

        {/* Right Actions - Visible on hover */}
        <div className="flex items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100">
          {/* Favorite Button */}
          <button
            onClick={handleFavoriteClick}
            className="rounded p-1.5 hover:bg-amber-100 dark:hover:bg-amber-950"
            aria-label={task.isFavorite ? 'Desmarcar favorita' : 'Marcar favorita'}
            title="Favorita"
          >
            <Star
              size={16}
              className={cn(
                'transition-colors',
                task.isFavorite
                  ? 'fill-amber-400 text-amber-400'
                  : 'text-gray-400'
              )}
            />
          </button>

          {/* Menu Button */}
          <button
            onClick={handleMenuClick}
            className="rounded p-1.5 hover:bg-gray-200 dark:hover:bg-slate-700"
            aria-label="Opciones"
            title="Más opciones"
          >
            <MoreVertical size={16} className="text-gray-400" />
          </button>
        </div>

        {/* Overdue Indicator Line */}
        {isOverdue && (
          <div className="absolute bottom-0 left-0 h-1 w-full rounded-b-lg bg-red-500" />
        )}
      </motion.div>
    );
  }
);

TaskItem.displayName = 'TaskItem';

export default TaskItem;
