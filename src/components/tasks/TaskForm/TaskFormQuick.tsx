/**
 * @file TaskFormQuick.tsx
 * @description Formulario rápido para crear tareas (< 10 segundos)
 * Solo 4 campos: Título, Fecha, Prioridad, Categoría
 */

'use client';

import { memo, useState } from 'react';
import { motion } from 'framer-motion';
import { TaskPriority, TaskCategory, CreateTaskRequest } from '@/types/task';
import { PRIORITY_CONFIG, CATEGORY_CONFIG, DEFAULT_TASK_VALUES } from '@/constants/tasks';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { cn } from '@/lib/cn';
import { Calendar, AlertCircle } from 'lucide-react';

interface TaskFormQuickProps {
  onSubmit: (task: CreateTaskRequest) => Promise<void> | void;
  onCancel?: () => void;
  isLoading?: boolean;
}

/**
 * TaskFormQuick Component
 * Formulario ultrarrápido para crear tareas
 * - Título (enfocado automáticamente)
 * - Fecha límite
 * - Prioridad (5 opciones)
 * - Categoría (8 opciones)
 * Tiempo estimado: < 10 segundos
 */
export const TaskFormQuick = memo(
  ({ onSubmit, onCancel, isLoading = false }: TaskFormQuickProps) => {
    const [title, setTitle] = useState('');
    const [due_date, setDueDate] = useState('');
    const [priority, setPriority] = useState<TaskPriority>(DEFAULT_TASK_VALUES.priority);
    const [category, setCategory] = useState<TaskCategory>(DEFAULT_TASK_VALUES.category);
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      setError('');

      // Validar título
      if (!title.trim()) {
        setError('El título es requerido');
        return;
      }

      if (title.length > 255) {
        setError('El título no debe exceder 255 caracteres');
        return;
      }

      try {
        const taskData: CreateTaskRequest = {
          title: title.trim(),
          priority,
          category,
          due_date: due_date ? new Date(due_date) : undefined,
        };

        await onSubmit(taskData);

        // Reset form
        setTitle('');
        setDueDate('');
        setPriority(DEFAULT_TASK_VALUES.priority);
        setCategory(DEFAULT_TASK_VALUES.category);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Error al crear la tarea');
      }
    };

    // Quick date presets
    const today = new Date().toISOString().split('T')[0];
    const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];
    const nextWeek = new Date(Date.now() + 604800000).toISOString().split('T')[0];

    return (
      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-4"
      >
        {/* Error Message */}
        {error && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-2 rounded-lg bg-red-50 p-3 text-sm text-red-700 dark:bg-red-950 dark:text-red-300"
          >
            <AlertCircle size={16} />
            {error}
          </motion.div>
        )}

        {/* Title Input - Auto focused */}
        <Input
          autoFocus
          label="Título de la tarea"
          placeholder="Ej: Diseñar página de login"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          maxLength={255}
          disabled={isLoading}
          aria-label="Título de la tarea"
          required
        />

        {/* Priority Selector */}
        <div className="space-y-2">
          <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">
            Prioridad
          </label>
          <div className="grid grid-cols-5 gap-2">
            {(Object.entries(PRIORITY_CONFIG) as Array<[TaskPriority, any]>).map(
              ([key, config]) => (
                <motion.button
                  key={key}
                  type="button"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setPriority(key)}
                  className={cn(
                    'flex flex-col items-center gap-1 rounded-lg p-3 transition-all',
                    priority === key
                      ? `ring-2 ${config.color} ring-offset-2 dark:ring-offset-slate-900`
                      : 'hover:bg-gray-100 dark:hover:bg-slate-700'
                  )}
                  title={config.label}
                  disabled={isLoading}
                >
                  <span className="text-xl">{config.icon}</span>
                  <span className="text-xs font-semibold">{config.label}</span>
                </motion.button>
              )
            )}
          </div>
        </div>

        {/* Category Selector */}
        <div className="space-y-2">
          <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">
            Categoría
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as TaskCategory)}
            disabled={isLoading}
            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-800 dark:text-white"
            aria-label="Categoría de la tarea"
          >
            {(Object.entries(CATEGORY_CONFIG) as Array<[TaskCategory, any]>).map(
              ([key, config]) => (
                <option key={key} value={key}>
                  {config.icon} {config.label}
                </option>
              )
            )}
          </select>
        </div>

        {/* Due Date */}
        <div className="space-y-2">
          <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">
            Fecha límite
          </label>
          <input
            type="date"
            value={due_date}
            onChange={(e) => setDueDate(e.target.value)}
            disabled={isLoading}
            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-800 dark:text-white"
            aria-label="Fecha límite"
          />

          {/* Quick presets */}
          <div className="flex flex-wrap gap-2">
            <motion.button
              type="button"
              whileHover={{ scale: 1.05 }}
              onClick={() => setDueDate(today)}
              className="text-xs rounded bg-blue-100 px-2 py-1 font-medium text-blue-700 hover:bg-blue-200 dark:bg-blue-950 dark:text-blue-300"
              disabled={isLoading}
            >
              Hoy
            </motion.button>
            <motion.button
              type="button"
              whileHover={{ scale: 1.05 }}
              onClick={() => setDueDate(tomorrow)}
              className="text-xs rounded bg-blue-100 px-2 py-1 font-medium text-blue-700 hover:bg-blue-200 dark:bg-blue-950 dark:text-blue-300"
              disabled={isLoading}
            >
              Mañana
            </motion.button>
            <motion.button
              type="button"
              whileHover={{ scale: 1.05 }}
              onClick={() => setDueDate(nextWeek)}
              className="text-xs rounded bg-blue-100 px-2 py-1 font-medium text-blue-700 hover:bg-blue-200 dark:bg-blue-950 dark:text-blue-300"
              disabled={isLoading}
            >
              Próxima semana
            </motion.button>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3 pt-4">
          <Button
            type="submit"
            variant="primary"
            disabled={isLoading || !title.trim()}
            className="flex-1"
          >
            {isLoading ? 'Creando...' : '✓ Crear Tarea'}
          </Button>
          {onCancel && (
            <Button
              type="button"
              variant="outline"
              onClick={onCancel}
              disabled={isLoading}
              className="flex-1"
            >
              Cancelar
            </Button>
          )}
        </div>

        {/* Info */}
        <p className="text-center text-xs text-gray-500 dark:text-gray-400">
          💡 Modo rápido: Solo 4 campos. Aprox 10 segundos
        </p>
      </motion.form>
    );
  }
);

TaskFormQuick.displayName = 'TaskFormQuick';

export default TaskFormQuick;
