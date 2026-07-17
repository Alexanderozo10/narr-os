/**
 * @file TaskCreateModal.tsx
 * @description Modal para crear nuevas tareas
 * Permite seleccionar entre los 3 modos (Quick, Standard, Advanced)
 */

'use client';

import { memo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CreateTaskRequest } from '@/types/task';
import { TaskFormQuick, TaskFormStandard, TaskFormAdvanced } from './TaskForm';
import { cn } from '@/lib/cn';
import { X } from 'lucide-react';

type FormMode = 'quick' | 'standard' | 'advanced';

interface TaskCreateModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (task: CreateTaskRequest) => Promise<void>;
  defaultMode?: FormMode;
  isLoading?: boolean;
}

/**
 * TaskCreateModal Component
 * Modal para crear tareas con 3 modos:
 * - Quick: Ultrarrápido (< 10 seg)
 * - Standard: Campos intermedios
 * - Advanced: Todos los campos
 */
export const TaskCreateModal = memo(
  ({
    isOpen,
    onClose,
    onSubmit,
    defaultMode = 'quick',
    isLoading = false,
  }: TaskCreateModalProps) => {
    const [mode, setMode] = useState<FormMode>(defaultMode);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (task: CreateTaskRequest) => {
      setIsSubmitting(true);
      try {
        await onSubmit(task);
        onClose();
      } finally {
        setIsSubmitting(false);
      }
    };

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

            {/* Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.2 }}
              className="fixed left-1/2 top-1/2 z-50 w-full max-w-2xl -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-white p-6 shadow-2xl dark:bg-slate-800"
            >
              {/* Header */}
              <div className="mb-6 flex items-center justify-between border-b border-gray-200 pb-4 dark:border-slate-700">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  ✨ Nueva Tarea
                </h2>
                <button
                  onClick={onClose}
                  className="rounded-lg p-2 hover:bg-gray-100 dark:hover:bg-slate-700"
                  aria-label="Cerrar"
                >
                  <X size={24} className="text-gray-600 dark:text-gray-400" />
                </button>
              </div>

              {/* Mode Tabs */}
              <div className="mb-6 flex gap-2">
                {(
                  [
                    { key: 'quick', label: '⚡ Rápido', desc: '< 10 seg' },
                    { key: 'standard', label: '📋 Estándar', desc: 'Completo' },
                    { key: 'advanced', label: '🚀 Avanzado', desc: 'Todos' },
                  ] as const
                ).map(({ key, label, desc }) => (
                  <motion.button
                    key={key}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setMode(key)}
                    className={cn(
                      'flex-1 rounded-lg px-4 py-3 font-semibold transition-all duration-200',
                      mode === key
                        ? 'bg-primary-500 text-white shadow-lg'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-slate-700 dark:text-gray-300 dark:hover:bg-slate-600'
                    )}
                  >
                    <div className="text-sm">{label}</div>
                    <div className="text-xs opacity-75">{desc}</div>
                  </motion.button>
                ))}
              </div>

              {/* Form Content */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={mode}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.2 }}
                >
                  {mode === 'quick' && (
                    <TaskFormQuick
                      onSubmit={handleSubmit}
                      onCancel={onClose}
                      isLoading={isSubmitting || isLoading}
                    />
                  )}

                  {mode === 'standard' && (
                    <TaskFormStandard
                      onSubmit={handleSubmit}
                      onCancel={onClose}
                      isLoading={isSubmitting || isLoading}
                    />
                  )}

                  {mode === 'advanced' && (
                    <TaskFormAdvanced
                      onSubmit={handleSubmit}
                      onCancel={onClose}
                      isLoading={isSubmitting || isLoading}
                    />
                  )}
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    );
  }
);

TaskCreateModal.displayName = 'TaskCreateModal';

export default TaskCreateModal;
