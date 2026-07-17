/**
 * @file TaskFormStandard.tsx
 * @description Formulario estándar para crear tareas
 * Incluye: descripción, proyecto, etiquetas, recordatorios, subtareas
 */

'use client';

import { memo, useState } from 'react';
import { motion } from 'framer-motion';
import { TaskPriority, TaskCategory, CreateTaskRequest } from '@/types/task';
import {
  PRIORITY_CONFIG,
  CATEGORY_CONFIG,
  REMINDER_PRESETS,
  DEFAULT_TASK_VALUES,
} from '@/constants/tasks';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { cn } from '@/lib/cn';
import { X, Plus, AlertCircle, ChevronDown } from 'lucide-react';
import TaskFormQuick from './TaskFormQuick';

interface TaskFormStandardProps {
  onSubmit: (task: CreateTaskRequest) => Promise<void> | void;
  onCancel?: () => void;
  isLoading?: boolean;
}

/**
 * TaskFormStandard Component
 * Formulario estándar con campos intermedios
 * - Título, Descripción
 * - Prioridad, Categoría
 * - Fecha límite
 * - Proyecto (opcional)
 * - Etiquetas (múltiples)
 * - Recordatorios
 * - Subtareas rápidas
 */
export const TaskFormStandard = memo(
  ({ onSubmit, onCancel, isLoading = false }: TaskFormStandardProps) => {
    const [showQuick, setShowQuick] = useState(false);

    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [due_date, setDueDate] = useState('');
    const [priority, setPriority] = useState<TaskPriority>(DEFAULT_TASK_VALUES.priority);
    const [category, setCategory] = useState<TaskCategory>(DEFAULT_TASK_VALUES.category);
    const [projectId, setProjectId] = useState('');

    const [tags, setTags] = useState<string[]>([]);
    const [newTag, setNewTag] = useState('');

    const [reminders, setReminders] = useState<number[]>([]);

    const [subtasks, setSubtasks] = useState<string[]>([]);
    const [newSubtask, setNewSubtask] = useState('');

    const [error, setError] = useState('');
    const [showAdvanced, setShowAdvanced] = useState(false);

    const handleAddTag = () => {
      if (newTag.trim() && !tags.includes(newTag.trim())) {
        setTags([...tags, newTag.trim()]);
        setNewTag('');
      }
    };

    const handleRemoveTag = (tag: string) => {
      setTags(tags.filter((t) => t !== tag));
    };

    const handleAddSubtask = () => {
      if (newSubtask.trim()) {
        setSubtasks([...subtasks, newSubtask.trim()]);
        setNewSubtask('');
      }
    };

    const handleRemoveSubtask = (index: number) => {
      setSubtasks(subtasks.filter((_, i) => i !== index));
    };

    const handleToggleReminder = (minutes: number) => {
      if (reminders.includes(minutes)) {
        setReminders(reminders.filter((r) => r !== minutes));
      } else {
        setReminders([...reminders, minutes]);
      }
    };

    const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      setError('');

      // Validar título
      if (!title.trim()) {
        setError('El título es requerido');
        return;
      }

      try {
        const taskData: CreateTaskRequest = {
          title: title.trim(),
          description: description.trim() || undefined,
          priority,
          category,
          due_date: due_date ? new Date(due_date) : undefined,
          projectId: projectId || undefined,
          tags: tags.length > 0 ? tags : undefined,
          reminders:
            reminders.length > 0
              ? reminders.map((minutes) => ({
                  reminderType: 'minutes_before',
                  timeBeforeMinutes: minutes,
                  notificationMethod: 'push',
                }))
              : undefined,
        };

        await onSubmit(taskData);

        // Reset form
        setTitle('');
        setDescription('');
        setDueDate('');
        setPriority(DEFAULT_TASK_VALUES.priority);
        setCategory(DEFAULT_TASK_VALUES.category);
        setProjectId('');
        setTags([]);
        setReminders([]);
        setSubtasks([]);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Error al crear la tarea');
      }
    };

    if (showQuick) {
      return (
        <div>
          <button
            onClick={() => setShowQuick(false)}
            className="mb-4 text-sm font-medium text-primary-600 hover:text-primary-700 dark:text-primary-400"
          >
            ← Volver a modo estándar
          </button>
          <TaskFormQuick
            onSubmit={onSubmit}
            onCancel={() => setShowQuick(false)}
            isLoading={isLoading}
          />
        </div>
      );
    }

    return (
      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-4 max-h-[80vh] overflow-y-auto pr-2"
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

        {/* Title */}
        <Input
          autoFocus
          label="Título *"
          placeholder="Ej: Diseñar página de login"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          maxLength={255}
          disabled={isLoading}
          required
        />

        {/* Description */}
        <div className="space-y-2">
          <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">
            Descripción
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Añade detalles, notas o instrucciones..."
            disabled={isLoading}
            rows={4}
            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-800 dark:text-white"
          />
          <p className="text-xs text-gray-500 dark:text-gray-400">
            {description.length}/5000 caracteres
          </p>
        </div>

        {/* Priority & Category Row */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">
              Prioridad
            </label>
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value as TaskPriority)}
              disabled={isLoading}
              className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-800 dark:text-white"
            >
              {(Object.entries(PRIORITY_CONFIG) as Array<[TaskPriority, any]>).map(
                ([key, config]) => (
                  <option key={key} value={key}>
                    {config.icon} {config.label}
                  </option>
                )
              )}
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">
              Categoría
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as TaskCategory)}
              disabled={isLoading}
              className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-800 dark:text-white"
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
        </div>

        {/* Date & Project Row */}
        <div className="grid grid-cols-2 gap-4">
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
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">
              Proyecto
            </label>
            <input
              type="text"
              value={projectId}
              onChange={(e) => setProjectId(e.target.value)}
              placeholder="Ej: NARR OS"
              disabled={isLoading}
              className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-800 dark:text-white"
            />
          </div>
        </div>

        {/* Tags */}
        <div className="space-y-2">
          <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">
            Etiquetas
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              value={newTag}
              onChange={(e) => setNewTag(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleAddTag()}
              placeholder="Agregar etiqueta..."
              disabled={isLoading}
              className="flex-1 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-800 dark:text-white"
            />
            <Button onClick={handleAddTag} variant="secondary" size="sm" disabled={isLoading}>
              <Plus size={16} />
            </Button>
          </div>
          {tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {tags.map((tag) => (
                <motion.div
                  key={tag}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="flex items-center gap-2 rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-700 dark:bg-blue-950 dark:text-blue-300"
                >
                  {tag}
                  <button
                    type="button"
                    onClick={() => handleRemoveTag(tag)}
                    className="hover:text-blue-900 dark:hover:text-blue-200"
                  >
                    <X size={14} />
                  </button>
                </motion.div>
              ))}
            </div>
          )}
        </div>

        {/* Recordatorios */}
        <div className="space-y-2">
          <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">
            Recordatorios
          </label>
          <div className="grid grid-cols-2 gap-2">
            {REMINDER_PRESETS.map((preset) => (
              <motion.button
                key={preset.minutes}
                type="button"
                whileHover={{ scale: 1.05 }}
                onClick={() => handleToggleReminder(preset.minutes)}
                className={cn(
                  'rounded-lg px-3 py-2 text-sm font-medium transition-all',
                  reminders.includes(preset.minutes)
                    ? 'bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-slate-700 dark:text-gray-300'
                )}
                disabled={isLoading}
              >
                {reminders.includes(preset.minutes) ? '✓' : ''} {preset.label}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Subtasks Quick */}
        <div className="space-y-2">
          <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">
            Subtareas rápidas
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              value={newSubtask}
              onChange={(e) => setNewSubtask(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleAddSubtask()}
              placeholder="Agregar subtarea..."
              disabled={isLoading}
              className="flex-1 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-800 dark:text-white"
            />
            <Button onClick={handleAddSubtask} variant="secondary" size="sm" disabled={isLoading}>
              <Plus size={16} />
            </Button>
          </div>
          {subtasks.length > 0 && (
            <ul className="space-y-1">
              {subtasks.map((subtask, idx) => (
                <li
                  key={idx}
                  className="flex items-center justify-between rounded-lg bg-gray-100 px-3 py-2 text-sm dark:bg-slate-700"
                >
                  <span className="text-gray-700 dark:text-gray-300">□ {subtask}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveSubtask(idx)}
                    className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                  >
                    <X size={16} />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Modo rápido link */}
        <button
          type="button"
          onClick={() => setShowQuick(true)}
          className="w-full text-center text-sm font-medium text-primary-600 hover:text-primary-700 dark:text-primary-400 py-2"
        >
          ↙ Cambiar a modo rápido
        </button>

        {/* Actions */}
        <div className="flex gap-3 pt-4 sticky bottom-0 bg-white dark:bg-slate-900">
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
        <p className="text-center text-xs text-gray-500 dark:text-gray-400 pb-2">
          📌 Modo estándar: Campos intermedios para tareas complejas
        </p>
      </motion.form>
    );
  }
);

TaskFormStandard.displayName = 'TaskFormStandard';

export default TaskFormStandard;
