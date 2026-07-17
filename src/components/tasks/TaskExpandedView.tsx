'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Task } from '@/types/task';
import { X } from 'lucide-react';
import { PriorityBadge, StatusBadge, CategoryChip, DueDateBadge } from './TaskBadges';
import { cn } from '@/lib/cn';

interface TaskExpandedViewProps {
  task: Task;
  isOpen: boolean;
  onClose: () => void;
}

/**
 * TaskExpandedView Component
 * Vista expandida de tarea en drawer modal
 * Muestra toda la información detallada
 */
export const TaskExpandedView = ({
  task,
  isOpen,
  onClose,
}: TaskExpandedViewProps) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/50"
          />

          {/* Drawer */}
          <motion.div
            initial={{ opacity: 0, x: 400 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 400 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed right-0 top-0 z-50 h-screen w-full max-w-xl overflow-y-auto bg-white dark:bg-slate-800 shadow-2xl"
          >
            {/* Header */}
            <div className="sticky top-0 flex items-center justify-between border-b border-gray-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-800">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                Detalles de Tarea
              </h2>
              <button
                onClick={onClose}
                className="rounded-lg p-2 hover:bg-gray-100 dark:hover:bg-slate-700"
                aria-label="Cerrar"
              >
                <X size={24} className="text-gray-600 dark:text-gray-400" />
              </button>
            </div>

            {/* Content */}
            <div className="space-y-6 p-6">
              {/* Title */}
              <div>
                <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-2">
                  Título
                </p>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                  {task.title}
                </h3>
              </div>

              {/* Metadata Grid */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs font-semibold text-gray-600 dark:text-gray-400 mb-2 uppercase tracking-wide">
                    Prioridad
                  </p>
                  <PriorityBadge priority={task.priority} size="md" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-gray-600 dark:text-gray-400 mb-2 uppercase tracking-wide">
                    Estado
                  </p>
                  <StatusBadge status={task.status} />
                </div>
                <div>
                  <p className="text-xs font-semibold text-gray-600 dark:text-gray-400 mb-2 uppercase tracking-wide">
                    Categoría
                  </p>
                  <CategoryChip category={task.category} />
                </div>
                {task.due_date && (
                  <div>
                    <p className="text-xs font-semibold text-gray-600 dark:text-gray-400 mb-2 uppercase tracking-wide">
                      Fecha Límite
                    </p>
                    <DueDateBadge due_date={task.due_date} status={task.status} />
                  </div>
                )}
              </div>

              {/* Description */}
              {task.description && (
                <div>
                  <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-2">
                    Descripción
                  </p>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    {task.description}
                  </p>
                </div>
              )}

              {/* Additional Info */}
              <div className="space-y-4 border-t border-gray-200 pt-6 dark:border-slate-700">
                {task.estimatedTimeMinutes && (
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Tiempo Estimado</span>
                    <span className="font-semibold text-gray-900 dark:text-white">
                      {task.estimatedTimeMinutes} minutos
                    </span>
                  </div>
                )}

                {task.projectId && (
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Proyecto</span>
                    <span className="font-semibold text-gray-900 dark:text-white">
                      {task.projectId}
                    </span>
                  </div>
                )}

                {task.completedAt && (
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Completada el</span>
                    <span className="font-semibold text-green-600 dark:text-green-400">
                      {new Date(task.completedAt).toLocaleDateString()}
                    </span>
                  </div>
                )}

                {task.daysOverdue !== undefined && task.daysOverdue > 0 && (
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Días Vencida</span>
                    <span className="font-semibold text-red-600 dark:text-red-400">
                      {task.daysOverdue}
                    </span>
                  </div>
                )}
              </div>

              {/* Gamification Info */}
              <div className="space-y-4 border-t border-gray-200 pt-6 dark:border-slate-700 rounded-lg bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-950 dark:to-blue-950 p-4">
                <p className="text-sm font-semibold text-gray-900 dark:text-white">
                  Recompensas
                </p>
                <div className="flex gap-4">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">⭐</span>
                    <div>
                      <p className="text-xs text-gray-600 dark:text-gray-400">XP</p>
                      <p className="font-bold text-gray-900 dark:text-white">
                        {task.xpReward}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">💰</span>
                    <div>
                      <p className="text-xs text-gray-600 dark:text-gray-400">Monedas</p>
                      <p className="font-bold text-gray-900 dark:text-white">
                        {task.coinsReward}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Info */}
              <div className="text-xs text-gray-500 dark:text-gray-400">
                <p>Creada: {new Date(task.createdAt).toLocaleDateString()}</p>
                <p>Actualizada: {new Date(task.updatedAt).toLocaleDateString()}</p>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default TaskExpandedView;
