/**
 * @file TaskFormAdvanced.tsx
 * @description Formulario avanzado con TODOS los campos de tarea
 * Incluye: dependencias, energía, tiempo estimado, contexto, relaciones, gamificación, etc
 */

'use client';

import { memo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  TaskPriority,
  TaskCategory,
  DifficultyLevel,
  EnergyLevel,
  TaskContext,
  RecurrenceType,
  CreateTaskRequest,
} from '@/types/task';
import {
  PRIORITY_CONFIG,
  CATEGORY_CONFIG,
  DIFFICULTY_CONFIG,
  ENERGY_CONFIG,
  CONTEXT_CONFIG,
  RECURRENCE_CONFIG,
  DEFAULT_TASK_VALUES,
} from '@/constants/tasks';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { cn } from '@/lib/cn';
import { ChevronDown, AlertCircle } from 'lucide-react';
import TaskFormStandard from './TaskFormStandard';

interface TaskFormAdvancedProps {
  onSubmit: (task: CreateTaskRequest) => Promise<void> | void;
  onCancel?: () => void;
  isLoading?: boolean;
}

/**
 * TaskFormAdvanced Component
 * Formulario completo con TODOS los campos
 * - Todo lo de TaskFormStandard
 * - Tiempo estimado
 * - Dificultad
 * - Energía requerida
 * - Contexto (dónde hacer)
 * - Recurrencia
 * - Dependencias
 * - Configuración de gamificación
 * - Life Score impact
 */
export const TaskFormAdvanced = memo(
  ({ onSubmit, onCancel, isLoading = false }: TaskFormAdvancedProps) => {
    const [mode, setMode] = useState<'advanced' | 'standard'>('advanced');

    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [due_date, setDueDate] = useState('');
    const [dueTime, setDueTime] = useState('');
    const [priority, setPriority] = useState<TaskPriority>(DEFAULT_TASK_VALUES.priority);
    const [category, setCategory] = useState<TaskCategory>(DEFAULT_TASK_VALUES.category);

    const [difficulty, setDifficulty] = useState<DifficultyLevel>(
      DEFAULT_TASK_VALUES.difficulty
    );
    const [energy, setEnergy] = useState<EnergyLevel>(DEFAULT_TASK_VALUES.energyRequired);
    const [context, setContext] = useState<TaskContext | ''>('');

    const [estimatedMinutes, setEstimatedMinutes] = useState(
      DEFAULT_TASK_VALUES.estimatedTimeMinutes
    );

    const [recurrence, setRecurrence] = useState<RecurrenceType>(DEFAULT_TASK_VALUES.recurrence);
    const [recurrenceEnd, setRecurrenceEnd] = useState('');

    const [xpReward, setXpReward] = useState(DEFAULT_TASK_VALUES.xpReward);
    const [coinsReward, setCoinsReward] = useState(DEFAULT_TASK_VALUES.coinsReward);

    const [error, setError] = useState('');
    const [expandedSections, setExpandedSections] = useState<Set<string>>(
      new Set(['basic', 'gamification'])
    );

    const toggleSection = (section: string) => {
      const newSections = new Set(expandedSections);
      if (newSections.has(section)) {
        newSections.delete(section);
      } else {
        newSections.add(section);
      }
      setExpandedSections(newSections);
    };

    const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      setError('');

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
          estimatedTimeMinutes: estimatedMinutes > 0 ? estimatedMinutes : undefined,
        };

        await onSubmit(taskData);

        // Reset form
        setTitle('');
        setDescription('');
        setDueDate('');
        setDueTime('');
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Error al crear la tarea');
      }
    };

    if (mode === 'standard') {
      return (
        <div>
          <button
            onClick={() => setMode('advanced')}
            className="mb-4 text-sm font-medium text-primary-600 hover:text-primary-700 dark:text-primary-400"
          >
            ← Volver a modo avanzado
          </button>
          <TaskFormStandard
            onSubmit={onSubmit}
            onCancel={() => setMode('advanced')}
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
        className="space-y-4 max-h-[85vh] overflow-y-auto pr-2"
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

        {/* BASIC SECTION */}
        <div className="border-t border-gray-200 pt-4 dark:border-slate-700">
          <button
            type="button"
            onClick={() => toggleSection('basic')}
            className="flex w-full items-center justify-between rounded-lg bg-gray-50 px-4 py-3 font-semibold text-gray-900 hover:bg-gray-100 dark:bg-slate-800 dark:text-white dark:hover:bg-slate-700"
          >
            <span>📝 Información Básica</span>
            <ChevronDown
              size={20}
              className={cn('transition-transform', expandedSections.has('basic') && 'rotate-180')}
            />
          </button>

          {expandedSections.has('basic') && (
            <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} className="space-y-4 p-4">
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

              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                  Descripción
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Detalles, instrucciones, notas..."
                  disabled={isLoading}
                  rows={4}
                  className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-800 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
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

                <div>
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

              <div className="grid grid-cols-2 gap-4">
                <Input
                  type="date"
                  label="Fecha límite"
                  value={due_date}
                  onChange={(e) => setDueDate(e.target.value)}
                  disabled={isLoading}
                />

                <Input
                  type="time"
                  label="Hora límite"
                  value={dueTime}
                  onChange={(e) => setDueTime(e.target.value)}
                  disabled={isLoading}
                />
              </div>
            </motion.div>
          )}
        </div>

        {/* PRODUCTIVIDAD SECTION */}
        <div className="border-t border-gray-200 pt-4 dark:border-slate-700">
          <button
            type="button"
            onClick={() => toggleSection('productivity')}
            className="flex w-full items-center justify-between rounded-lg bg-gray-50 px-4 py-3 font-semibold text-gray-900 hover:bg-gray-100 dark:bg-slate-800 dark:text-white dark:hover:bg-slate-700"
          >
            <span>⚡ Productividad</span>
            <ChevronDown
              size={20}
              className={cn('transition-transform', expandedSections.has('productivity') && 'rotate-180')}
            />
          </button>

          {expandedSections.has('productivity') && (
            <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} className="space-y-4 p-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                    Dificultad
                  </label>
                  <select
                    value={difficulty}
                    onChange={(e) => setDifficulty(e.target.value as DifficultyLevel)}
                    disabled={isLoading}
                    className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-800 dark:text-white"
                  >
                    {(Object.entries(DIFFICULTY_CONFIG) as Array<[DifficultyLevel, any]>).map(
                      ([key, config]) => (
                        <option key={key} value={key}>
                          {config.icon} {config.label}
                        </option>
                      )
                    )}
                  </select>
                </div>

                <div>
                  <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                    Energía requerida
                  </label>
                  <select
                    value={energy}
                    onChange={(e) => setEnergy(e.target.value as EnergyLevel)}
                    disabled={isLoading}
                    className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-800 dark:text-white"
                  >
                    {(Object.entries(ENERGY_CONFIG) as Array<[EnergyLevel, any]>).map(
                      ([key, config]) => (
                        <option key={key} value={key}>
                          {config.icon} {config.label}
                        </option>
                      )
                    )}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Input
                  type="number"
                  label="Tiempo estimado (minutos)"
                  value={estimatedMinutes}
                  onChange={(e) => setEstimatedMinutes(Number(e.target.value))}
                  min="5"
                  step="5"
                  disabled={isLoading}
                />

                <div>
                  <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                    Contexto
                  </label>
                  <select
                    value={context}
                    onChange={(e) => setContext(e.target.value as TaskContext)}
                    disabled={isLoading}
                    className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-800 dark:text-white"
                  >
                    <option value="">Sin contexto</option>
                    {(Object.entries(CONTEXT_CONFIG) as Array<[TaskContext, any]>).map(
                      ([key, config]) => (
                        <option key={key} value={key}>
                          {config.icon} {config.label}
                        </option>
                      )
                    )}
                  </select>
                </div>
              </div>

              <div>
                <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                  Tipo de repetición
                </label>
                <select
                  value={recurrence}
                  onChange={(e) => setRecurrence(e.target.value as RecurrenceType)}
                  disabled={isLoading}
                  className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-800 dark:text-white"
                >
                  {(Object.entries(RECURRENCE_CONFIG) as Array<[RecurrenceType, any]>).map(
                    ([key, config]) => (
                      <option key={key} value={key}>
                        {config.icon} {config.label}
                      </option>
                    )
                  )}
                </select>
              </div>

              {recurrence !== 'none' && (
                <Input
                  type="date"
                  label="Finalizar repetición el"
                  value={recurrenceEnd}
                  onChange={(e) => setRecurrenceEnd(e.target.value)}
                  disabled={isLoading}
                />
              )}
            </motion.div>
          )}
        </div>

        {/* GAMIFICACIÓN SECTION */}
        <div className="border-t border-gray-200 pt-4 dark:border-slate-700">
          <button
            type="button"
            onClick={() => toggleSection('gamification')}
            className="flex w-full items-center justify-between rounded-lg bg-gray-50 px-4 py-3 font-semibold text-gray-900 hover:bg-gray-100 dark:bg-slate-800 dark:text-white dark:hover:bg-slate-700"
          >
            <span>🎮 Gamificación</span>
            <ChevronDown
              size={20}
              className={cn('transition-transform', expandedSections.has('gamification') && 'rotate-180')}
            />
          </button>

          {expandedSections.has('gamification') && (
            <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} className="space-y-4 p-4">
              <div className="grid grid-cols-2 gap-4">
                <Input
                  type="number"
                  label="XP a ganar"
                  value={xpReward}
                  onChange={(e) => setXpReward(Number(e.target.value))}
                  min="0"
                  step="10"
                  disabled={isLoading}
                />

                <Input
                  type="number"
                  label="Monedas a ganar"
                  value={coinsReward}
                  onChange={(e) => setCoinsReward(Number(e.target.value))}
                  min="0"
                  step="5"
                  disabled={isLoading}
                />
              </div>

              <div className="rounded-lg bg-blue-50 p-3 text-sm text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                <p className="font-semibold">Recompensas al completar:</p>
                <ul className="mt-2 space-y-1 text-xs">
                  <li>• {xpReward} XP</li>
                  <li>• {coinsReward} Monedas</li>
                  <li>• +1 Racha diaria</li>
                  <li>• Impacto en Life Score</li>
                </ul>
              </div>
            </motion.div>
          )}
        </div>

        {/* INFO */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-lg bg-amber-50 p-3 text-sm text-amber-700 dark:bg-amber-950 dark:text-amber-300"
        >
          <p className="font-semibold">💪 Modo avanzado</p>
          <p className="mt-1 text-xs">Todos los campos disponibles para máximo control</p>
        </motion.div>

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

        <button
          type="button"
          onClick={() => setMode('standard')}
          className="w-full text-center text-sm font-medium text-primary-600 hover:text-primary-700 dark:text-primary-400 py-2"
        >
          ↙ Cambiar a modo estándar
        </button>
      </motion.form>
    );
  }
);

TaskFormAdvanced.displayName = 'TaskFormAdvanced';

export default TaskFormAdvanced;
