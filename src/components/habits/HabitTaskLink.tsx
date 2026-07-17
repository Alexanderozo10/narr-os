/**
 * @file HabitTaskLink.tsx
 * @description Componente para mostrar tareas vinculadas a un hábito
 *
 * Muestra:
 * - Tareas vinculadas
 * - Estado de cada tarea
 * - Opción para desvincular
 * - Link a la tarea
 */

import React, { useEffect, useState } from 'react';
import { CheckCircle2, Circle, Trash2, ListTodo } from 'lucide-react';
import { supabase } from '@/lib/supabase-client';
import * as habitIntegration from '@/services/habits/habitIntegrationService';

interface HabitTaskLinkProps {
  habitId: string;
  linkedTaskIds?: string[];
  onUnlink?: (habitId: string, taskId: string) => void;
  isLoading?: boolean;
}

interface LinkedTask {
  id: string;
  title: string;
  status: string;
  priority: string;
  due_date?: string;
}

export const HabitTaskLink: React.FC<HabitTaskLinkProps> = ({
  habitId,
  linkedTaskIds = [],
  onUnlink,
  isLoading = false,
}) => {
  const [tasks, setTasks] = useState<LinkedTask[]>([]);
  const [isLoadingTasks, setIsLoadingTasks] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [unloadingTaskId, setUnloadingTaskId] = useState<string | null>(null);

  // Cargar datos de las tareas vinculadas
  useEffect(() => {
    if (!linkedTaskIds || linkedTaskIds.length === 0) {
      setTasks([]);
      return;
    }

    const loadTasks = async () => {
      try {
        setIsLoadingTasks(true);
        const { data, error: err } = await supabase
          .from('tasks')
          .select('id, title, status, priority, due_date')
          .in('id', linkedTaskIds);

        if (err) throw err;

        setTasks(
          (data || []).map((task: any) => ({
            id: task.id,
            title: task.title,
            status: task.status,
            priority: task.priority,
            due_date: task.due_date,
          }))
        );
        setError(null);
      } catch (err: any) {
        console.error('Error loading tasks:', err);
        setError(err.message);
      } finally {
        setIsLoadingTasks(false);
      }
    };

    loadTasks();
  }, [linkedTaskIds]);

  const handleUnlink = async (taskId: string) => {
    try {
      setUnloadingTaskId(taskId);
      await habitIntegration.unlinkHabitFromTask(habitId, taskId);
      setTasks(tasks.filter(t => t.id !== taskId));
      onUnlink?.(habitId, taskId);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setUnloadingTaskId(null);
    }
  };

  // Si no hay tareas vinculadas
  if (!linkedTaskIds || linkedTaskIds.length === 0) {
    return null;
  }

  // Loading state
  if (isLoadingTasks) {
    return (
      <div className="rounded-lg border border-border bg-card/50 p-3 animate-pulse">
        <div className="h-4 bg-muted rounded w-3/4 mb-2"></div>
        <div className="h-3 bg-muted rounded w-1/2"></div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="rounded-lg border border-red-200 bg-red-50 dark:bg-red-950 p-3">
        <p className="text-sm text-red-600 dark:text-red-400">
          Error cargando tareas: {error}
        </p>
      </div>
    );
  }

  // No tasks found
  if (tasks.length === 0) {
    return null;
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical':
        return 'text-red-600 dark:text-red-400';
      case 'high':
        return 'text-orange-600 dark:text-orange-400';
      case 'medium':
        return 'text-yellow-600 dark:text-yellow-400';
      case 'low':
        return 'text-green-600 dark:text-green-400';
      default:
        return 'text-muted-foreground';
    }
  };

  const isTaskCompleted = (status: string) => {
    return status === 'completed';
  };

  return (
    <div className="rounded-lg border border-border bg-gradient-to-r from-purple-50 to-transparent dark:from-purple-950/20 dark:to-transparent p-3 space-y-2">
      {/* Header */}
      <div className="flex items-center gap-2 mb-2">
        <ListTodo className="h-4 w-4 text-purple-600 dark:text-purple-400" />
        <p className="text-sm font-semibold text-foreground">
          Tareas Vinculadas ({tasks.length})
        </p>
      </div>

      {/* Tasks list */}
      <div className="space-y-2">
        {tasks.map((task) => (
          <div
            key={task.id}
            className="flex items-start justify-between gap-2 p-2 rounded-md bg-white/50 dark:bg-white/5 hover:bg-white/70 dark:hover:bg-white/10 transition-colors"
          >
            {/* Status icon and title */}
            <div className="flex items-start gap-2 flex-1 min-w-0">
              {isTaskCompleted(task.status) ? (
                <CheckCircle2 className="h-4 w-4 text-green-600 dark:text-green-400 mt-0.5 flex-shrink-0" />
              ) : (
                <Circle className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
              )}
              <div className="min-w-0 flex-1">
                <p
                  className={`text-xs font-medium truncate ${
                    isTaskCompleted(task.status)
                      ? 'text-muted-foreground line-through'
                      : 'text-foreground'
                  }`}
                >
                  {task.title}
                </p>
                {task.priority && (
                  <p className={`text-xs ${getPriorityColor(task.priority)}`}>
                    {task.priority}
                  </p>
                )}
              </div>
            </div>

            {/* Unlink button */}
            <button
              onClick={() => handleUnlink(task.id)}
              disabled={unloadingTaskId === task.id || isLoading}
              className="p-1 rounded-md hover:bg-red-100 dark:hover:bg-red-900/30 text-red-600 dark:text-red-400 transition-colors disabled:opacity-50 flex-shrink-0"
              title="Desvincular tarea"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}
      </div>

      {/* Info message */}
      <p className="text-xs text-muted-foreground mt-2">
        Se marcan automáticamente cuando completas el hábito
      </p>
    </div>
  );
};

export default HabitTaskLink;
