'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, RotateCcw, Trash2 } from 'lucide-react';
import { Task, TaskStatus } from '@/types/task';
import { cn } from '@/lib/cn';
import { CategoryChip, PriorityBadge, DueDateBadge } from './TaskBadges';

interface CompletedTasksSectionProps {
  tasks: Task[];
  onRestore?: (taskId: string) => void;
  onDelete?: (taskId: string) => void;
  onExpand?: (taskId: string) => void;
}

/**
 * CompletedTasksSection Component
 * Sección colapsible que muestra tareas completadas
 * - Resumen con cantidad
 * - Expandible
 * - Opciones para restaurar o eliminar
 * - Animaciones suaves
 */
export const CompletedTasksSection = ({
  tasks,
  onRestore,
  onDelete,
  onExpand,
}: CompletedTasksSectionProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const completedTasks = tasks.filter((t) => t.status === TaskStatus.COMPLETED);

  if (completedTasks.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="rounded-xl border border-gray-200 bg-white dark:border-slate-700 dark:bg-slate-800 overflow-hidden"
    >
      {/* Header */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors"
      >
        <div className="flex items-center gap-3">
          <span className="text-xl">✅</span>
          <div className="text-left">
            <h3 className="font-semibold text-gray-900 dark:text-white">
              Tareas Completadas
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {completedTasks.length} {completedTasks.length === 1 ? 'tarea' : 'tareas'}
            </p>
          </div>
        </div>

        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronDown size={20} className="text-gray-400" />
        </motion.div>
      </button>

      {/* Content */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="border-t border-gray-200 dark:border-slate-700 divide-y divide-gray-200 dark:divide-slate-700"
          >
            {completedTasks.map((task, index) => (
              <motion.div
                key={task.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => onExpand?.(task.id)}
                className="group px-6 py-4 hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors cursor-pointer"
              >
                {/* Task Info */}
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-900 dark:text-white line-through text-gray-500 dark:text-gray-400">
                      {task.title}
                    </p>
                    <div className="flex items-center gap-2 mt-2 flex-wrap">
                      <CategoryChip category={task.category} size="sm" />
                      <PriorityBadge priority={task.priority} size="sm" showLabel={false} />
                      {task.due_date && (
                        <DueDateBadge due_date={task.due_date} status={task.status} />
                      )}
                    </div>
                  </div>

                  {/* Completed Date */}
                  <div className="text-right flex-shrink-0">
                    <p className="text-xs font-medium text-green-600 dark:text-green-400">
                      ✓ Completada
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {task.completedAt
                        ? new Date(task.completedAt).toLocaleDateString()
                        : 'N/A'}
                    </p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onRestore?.(task.id);
                    }}
                    className="flex items-center gap-1.5 rounded px-2 py-1 text-xs font-medium text-blue-600 hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-blue-950"
                    title="Restaurar"
                  >
                    <RotateCcw size={14} />
                    Restaurar
                  </button>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      if (window.confirm('¿Eliminar esta tarea?')) {
                        onDelete?.(task.id);
                      }
                    }}
                    className="flex items-center gap-1.5 rounded px-2 py-1 text-xs font-medium text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950"
                    title="Eliminar"
                  >
                    <Trash2 size={14} />
                    Eliminar
                  </button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default CompletedTasksSection;
