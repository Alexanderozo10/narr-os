/**
 * @file TaskAutomationModal.tsx
 * @description Modal para configurar la automación de tareas con hábitos
 *
 * Permite:
 * - Habilitar/deshabilitar creación automática de tareas
 * - Seleccionar plantilla de tarea
 * - Ver tareas vinculadas
 */

import React, { useState, useEffect } from 'react';
import { X, Plus, Trash2 } from 'lucide-react';
import { supabase } from '@/lib/supabase-client';
import * as habitIntegration from '@/services/habits/habitIntegrationService';

interface TaskAutomationModalProps {
  isOpen: boolean;
  onClose: () => void;
  habitId: string;
  habitTitle: string;
  linkedTaskIds?: string[];
  autoCreateTask?: boolean;
  onSave?: (data: any) => void;
}

interface Task {
  id: string;
  title: string;
  category: string;
  priority: string;
}

export const TaskAutomationModal: React.FC<TaskAutomationModalProps> = ({
  isOpen,
  onClose,
  habitId,
  habitTitle,
  linkedTaskIds = [],
  autoCreateTask = false,
  onSave,
}) => {
  const [autoCreate, setAutoCreate] = useState(autoCreateTask);
  const [availableTasks, setAvailableTasks] = useState<Task[]>([]);
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);
  const [linkedTasks, setLinkedTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Cargar tareas disponibles
  useEffect(() => {
    if (!isOpen) return;

    const loadTasks = async () => {
      try {
        setIsLoading(true);
        // Cargar todas las tareas del usuario
        const { data, error: err } = await supabase
          .from('tasks')
          .select('id, title, category, priority')
          .order('created_at', { ascending: false });

        if (err) throw err;

        setAvailableTasks(data || []);

        // Cargar tareas vinculadas
        if (linkedTaskIds && linkedTaskIds.length > 0) {
          const linkedData = data?.filter((t: any) =>
            linkedTaskIds.includes(t.id)
          ) || [];
          setLinkedTasks(linkedData);
        }

        setError(null);
      } catch (err: any) {
        console.error('Error loading tasks:', err);
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    loadTasks();
  }, [isOpen, linkedTaskIds]);

  const handleAddTask = async () => {
    if (!selectedTaskId) return;

    try {
      setIsLoading(true);
      const taskToAdd = availableTasks.find(t => t.id === selectedTaskId);
      if (!taskToAdd) return;

      await habitIntegration.linkHabitToTask(habitId, selectedTaskId);
      setLinkedTasks([...linkedTasks, taskToAdd]);
      setSelectedTaskId(null);
      onSave?.({ linkedTaskIds: [...linkedTaskIds, selectedTaskId], autoCreateTask: autoCreate });
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRemoveTask = async (taskId: string) => {
    try {
      setIsLoading(true);
      await habitIntegration.unlinkHabitFromTask(habitId, taskId);
      setLinkedTasks(linkedTasks.filter(t => t.id !== taskId));
      onSave?.({
        linkedTaskIds: linkedTaskIds.filter(id => id !== taskId),
        autoCreateTask: autoCreate,
      });
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSave = () => {
    onSave?.({
      linkedTaskIds,
      autoCreateTask: autoCreate,
    });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center">
      <div className="bg-card rounded-lg shadow-lg max-w-md w-full mx-4 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border sticky top-0 bg-card">
          <h2 className="text-lg font-semibold">Automatizar Tareas</h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-muted rounded-md transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 space-y-4">
          {/* Habit info */}
          <div className="p-3 rounded-lg bg-muted/50">
            <p className="text-xs text-muted-foreground mb-1">Hábito</p>
            <p className="font-semibold">{habitTitle}</p>
          </div>

          {/* Auto-create toggle */}
          <div className="space-y-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={autoCreate}
                onChange={(e) => setAutoCreate(e.target.checked)}
                className="h-4 w-4 rounded border-border"
              />
              <span className="text-sm font-medium">
                Crear tareas automáticas diarias
              </span>
            </label>
            <p className="text-xs text-muted-foreground ml-6">
              Se creará automáticamente una tarea cada día que se active el hábito
            </p>
          </div>

          {/* Linked tasks */}
          {linkedTasks.length > 0 && (
            <div className="space-y-2">
              <p className="text-sm font-semibold">Tareas Vinculadas ({linkedTasks.length})</p>
              <div className="space-y-2">
                {linkedTasks.map((task) => (
                  <div
                    key={task.id}
                    className="flex items-center justify-between p-2 rounded-md bg-muted/50"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium truncate">{task.title}</p>
                      <p className="text-xs text-muted-foreground">{task.category}</p>
                    </div>
                    <button
                      onClick={() => handleRemoveTask(task.id)}
                      disabled={isLoading}
                      className="p-1 rounded-md hover:bg-red-100 dark:hover:bg-red-900/30 text-red-600 dark:text-red-400 transition-colors disabled:opacity-50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Add task */}
          <div className="space-y-2">
            <p className="text-sm font-semibold">Agregar Tarea</p>
            <div className="flex gap-2">
              <select
                value={selectedTaskId || ''}
                onChange={(e) => setSelectedTaskId(e.target.value || null)}
                disabled={isLoading}
                className="flex-1 px-3 py-2 rounded-md border border-border bg-background text-foreground text-sm"
              >
                <option value="">Seleccionar tarea...</option>
                {availableTasks
                  .filter(t => !linkedTasks.some(lt => lt.id === t.id))
                  .map((task) => (
                    <option key={task.id} value={task.id}>
                      {task.title} ({task.category})
                    </option>
                  ))}
              </select>
              <button
                onClick={handleAddTask}
                disabled={!selectedTaskId || isLoading}
                className="px-3 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Error */}
          {error && (
            <div className="p-3 rounded-md bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 text-sm">
              {error}
            </div>
          )}

          {/* Info */}
          <div className="p-3 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-blue-900 dark:text-blue-400 text-xs space-y-1">
            <p className="font-semibold">Cómo funciona:</p>
            <ul className="list-disc list-inside space-y-1">
              <li>Las tareas se marcan automáticamente cuando completas el hábito</li>
              <li>Puedes vincular múltiples tareas al mismo hábito</li>
              <li>Las tareas vinculadas se crean automáticamente cada día</li>
            </ul>
          </div>
        </div>

        {/* Footer */}
        <div className="flex gap-2 p-4 border-t border-border sticky bottom-0 bg-card">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2 rounded-md border border-border hover:bg-muted transition-colors text-sm font-medium"
          >
            Cancelar
          </button>
          <button
            onClick={handleSave}
            disabled={isLoading}
            className="flex-1 px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors disabled:opacity-50 text-sm font-medium"
          >
            Guardar
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskAutomationModal;
