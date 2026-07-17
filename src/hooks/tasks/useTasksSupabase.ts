/**
 * @file useTasksSupabase.ts
 * @description Hook para gestionar tareas con Supabase
 */

import { useState, useCallback, useMemo, useEffect } from 'react';
import { Task } from '@/types/task';
import * as taskService from '@/services/tasks/taskService';
import { supabase } from '@/lib/supabase-client';
import { useSessionInit } from '@/contexts/SessionInitContext';

export function useTasksSupabase(initialTasks: Task[] = []) {
  // Obtener userId del SessionInitContext DIRECTAMENTE (sin state intermedio)
  const { isSessionInitialized, userId: contextUserId } = useSessionInit();

  // IMPORTANTE: Empezar siempre con array vacío, no cargar de localStorage
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Calcular estadísticas basado en tareas actual
  const stats = useMemo(() => {
    console.log('[Supabase Hook] Recalculando stats con', tasks.length, 'tareas');

    const total = tasks.length;
    const completed = tasks.filter((t) => t.status === 'completed').length;
    const pending = tasks.filter((t) => t.status !== 'completed' && t.status !== 'cancelled').length;
    const overdue = tasks.filter(
      (t) => t.due_date && new Date(t.due_date) < new Date() && t.status !== 'completed'
    ).length;

    return {
      total,
      completed,
      pending,
      overdue,
    };
  }, [tasks]);

  /**
   * Guardar tareas en localStorage cuando cambien (para persistencia local)
   * SOLO guardar si hay tareas - NUNCA limpiar automáticamente
   */
  useEffect(() => {
    if (typeof window !== 'undefined' && tasks.length > 0) {
      try {
        localStorage.setItem('demo-tasks', JSON.stringify(tasks));
        console.log('💾 Tareas guardadas en localStorage:', tasks.length, 'items');
      } catch (e) {
        console.warn('Failed to save tasks to localStorage');
      }
    }
  }, [tasks]);

  /**
   * Cargar datos de Supabase cuando se autentica
   */
  useEffect(() => {
    if (contextUserId && isSessionInitialized) {
      console.log('📥 Cargando tareas de Supabase para userId:', contextUserId);
      const loadTasks = async () => {
        try {
          const loadedTasks = await taskService.getTasks(contextUserId);
          if (loadedTasks && loadedTasks.length > 0) {
            const transformed = loadedTasks.map(t => ({
              ...t,
              createdAt: t.created_at ? new Date(t.created_at) : new Date(t.createdAt),
              updatedAt: t.updated_at ? new Date(t.updated_at) : new Date(t.updatedAt),
              startDate: t.start_date ? new Date(t.start_date) : t.startDate,
              due_date: t.due_date ? new Date(t.due_date) : t.due_date,
              dueTime: t.due_time || t.dueTime,
              completedAt: t.completed_at ? new Date(t.completed_at) : t.completedAt,
              userId: t.user_id || t.userId,
              projectId: t.project_id || t.projectId,
              isFavorite: t.is_favorite || t.isFavorite,
              energyRequired: t.energy_required || t.energyRequired,
              recurrenceEndDate: t.recurrence_end_date ? new Date(t.recurrence_end_date) : t.recurrenceEndDate,
              recurrenceCustomDays: t.recurrence_custom_days || t.recurrenceCustomDays,
              estimatedTimeMinutes: t.estimated_time_minutes || t.estimatedTimeMinutes,
              timeSpentMinutes: t.time_spent_minutes || t.timeSpentMinutes,
              daysOverdue: t.days_overdue || t.daysOverdue,
              completionRate: t.completion_rate || t.completionRate,
              aiSummarizedText: t.ai_summarized_text || t.aiSummarizedText,
              aiSuggestedPriority: t.ai_suggested_priority || t.aiSuggestedPriority,
              aiSuggestedSubtasks: t.ai_suggested_subtasks || t.aiSuggestedSubtasks,
              aiEstimatedTime: t.ai_estimated_time || t.aiEstimatedTime,
              xpReward: t.xp_reward || t.xpReward,
              coinsReward: t.coins_reward || t.coinsReward,
              achievementUnlock: t.achievement_unlock || t.achievementUnlock,
              lifeScoreImpact: t.life_score_impact || t.lifeScoreImpact,
              deletedAt: t.deleted_at ? new Date(t.deleted_at) : t.deletedAt,
            })) as any;

            console.log('✅ Tareas cargadas de Supabase:', loadedTasks.length);
            console.log('📋 Tareas transformadas:', transformed.map(t => ({
              id: t.id,
              title: t.title,
              status: t.status,
              priority: t.priority,
            })));

            setTasks(transformed);
          }
        } catch (err) {
          console.error('❌ Error cargando tareas:', err);
        }
      };
      loadTasks();
    } else if (!contextUserId && isSessionInitialized) {
      // SOLO limpiar si la sesión YA SE INICIALIZÓ y NO hay usuario (demo mode)
      // NO limpiar mientras se está cargando la sesión
      localStorage.removeItem('demo-tasks');
      console.log('🧹 localStorage limpiado (demo mode)');
    }
  }, [contextUserId, isSessionInitialized]);

  /**
   * Agregar tarea (local + Supabase)
   */
  const addTask = useCallback(
    async (task: Task) => {
      try {
        setError(null);
        console.log('➕ Agregando tarea:', task.title);

        // Si tenemos contextUserId, guardar en Supabase
        if (contextUserId) {
          console.log('📡 Guardando en Supabase...');
          const savedTask = await taskService.createTask(contextUserId, task);

          // ✅ TRANSFORMAR la tarea devuelta por Supabase (snake_case → camelCase)
          const transformed = {
            ...savedTask,
            createdAt: savedTask.created_at ? new Date(savedTask.created_at) : new Date(),
            updatedAt: savedTask.updated_at ? new Date(savedTask.updated_at) : new Date(),
            startDate: savedTask.start_date ? new Date(savedTask.start_date) : savedTask.startDate,
            due_date: savedTask.due_date ? new Date(savedTask.due_date) : savedTask.due_date,
            dueTime: savedTask.due_time || savedTask.dueTime,
            completedAt: savedTask.completed_at ? new Date(savedTask.completed_at) : savedTask.completedAt,
            userId: savedTask.user_id || savedTask.userId,
            projectId: savedTask.project_id || savedTask.projectId,
            isFavorite: savedTask.is_favorite || savedTask.isFavorite,
            energyRequired: savedTask.energy_required || savedTask.energyRequired,
            recurrenceEndDate: savedTask.recurrence_end_date ? new Date(savedTask.recurrence_end_date) : savedTask.recurrenceEndDate,
            recurrenceCustomDays: savedTask.recurrence_custom_days || savedTask.recurrenceCustomDays,
            estimatedTimeMinutes: savedTask.estimated_time_minutes || savedTask.estimatedTimeMinutes,
            timeSpentMinutes: savedTask.time_spent_minutes || savedTask.timeSpentMinutes,
            daysOverdue: savedTask.days_overdue || savedTask.daysOverdue,
            completionRate: savedTask.completion_rate || savedTask.completionRate,
            aiSummarizedText: savedTask.ai_summarized_text || savedTask.aiSummarizedText,
            aiSuggestedPriority: savedTask.ai_suggested_priority || savedTask.aiSuggestedPriority,
            aiSuggestedSubtasks: savedTask.ai_suggested_subtasks || savedTask.aiSuggestedSubtasks,
            aiEstimatedTime: savedTask.ai_estimated_time || savedTask.aiEstimatedTime,
            xpReward: savedTask.xp_reward || savedTask.xpReward,
            coinsReward: savedTask.coins_reward || savedTask.coinsReward,
            achievementUnlock: savedTask.achievement_unlock || savedTask.achievementUnlock,
            lifeScoreImpact: savedTask.life_score_impact || savedTask.lifeScoreImpact,
            deletedAt: savedTask.deleted_at ? new Date(savedTask.deleted_at) : savedTask.deletedAt,
          } as any;

          // Actualizar estado local con tarea transformada
          setTasks(prev => {
            const updated = [transformed, ...prev];
            console.log('✅ Tarea guardada:', updated.length, 'items');
            console.log('📋 Tarea transformada:', {
              id: transformed.id,
              title: transformed.title,
              status: transformed.status,
              priority: transformed.priority,
            });
            return updated;
          });
          return transformed;
        } else {
          // Demo mode: crear tarea local
          console.log('⚠️ Demo mode: guardando solo en estado local');
          const newTask = {
            ...task,
            id: task.id || `temp-${Date.now()}`,
          };

          setTasks(prev => {
            const updated = [newTask as any, ...prev];
            console.log('✅ Tarea agregada localmente:', updated.length, 'items');
            return updated;
          });

          return newTask;
        }
      } catch (err: any) {
        const errorMsg = err.message || 'Error creando tarea';
        setError(errorMsg);
        console.error('❌ Error creating task:', errorMsg, err);
        throw err;
      }
    },
    [contextUserId]
  );

  /**
   * Actualizar tarea
   */
  const updateTask = useCallback(
    async (id: string, updates: Partial<Task>) => {
      if (!contextUserId) {
        setError('Usuario no autenticado');
        throw new Error('Usuario no autenticado');
      }

      try {
        setError(null);

        // Actualizar en Supabase
        const updated = await taskService.updateTask(id, updates);

        // Actualizar estado local
        setTasks(prev =>
          prev.map(t => (t.id === id ? { ...t, ...updated } : t))
        );

        return updated;
      } catch (err: any) {
        const errorMsg = err.message || 'Error actualizando tarea';
        setError(errorMsg);
        console.error('❌ Error updating task:', errorMsg);
        throw err;
      }
    },
    [contextUserId]
  );

  /**
   * Eliminar tarea
   */
  const deleteTask = useCallback(
    async (id: string) => {
      setError(null);
      console.log('🗑️ DELETETASK:', id, 'contextUserId:', contextUserId || 'DEMO');

      // SOLO intentar Supabase si hay contextUserId autenticado
      if (contextUserId) {
        try {
          console.log('📡 Intentando eliminar de Supabase...');
          await taskService.deleteTask(id);
          console.log('✅ Eliminado de Supabase');
        } catch (err: any) {
          console.error('❌ Supabase error:', err?.message);
          // Continuar de todos modos
        }
      }

      // Actualizar estado local SIEMPRE
      setTasks(prev => {
        const updated = prev.filter(t => t.id !== id);
        console.log(`%c✅ ACTUALIZADO: ${prev.length} → ${updated.length}`, 'color: green; font-weight: bold;');
        return updated;
      });
    },
    [contextUserId]
  );

  /**
   * Completar tarea
   */
  const completeTask = useCallback(
    async (id: string) => {
      try {
        setError(null);
        console.log('✅ Completando tarea:', id);

        const now = new Date();
        const updates = {
          status: 'completed' as const,
          completedAt: now,
          updatedAt: now,
        };

        if (contextUserId) {
          console.log('📡 Actualizando en Supabase...');
          await taskService.updateTask(id, updates);
        }

        // Actualizar estado local
        setTasks(prev =>
          prev.map(t =>
            t.id === id
              ? { ...t, status: 'completed' as const, completedAt: now, updatedAt: now }
              : t
          )
        );
      } catch (err: any) {
        const errorMsg = err.message || 'Error completando tarea';
        setError(errorMsg);
        console.error('❌ Error completing task:', errorMsg);
        throw err;
      }
    },
    [contextUserId]
  );

  /**
   * Restaurar tarea completada
   */
  const restoreTask = useCallback(
    async (id: string) => {
      try {
        setError(null);
        console.log('↩️ Restaurando tarea:', id);

        const now = new Date();
        const updates = {
          status: 'pending' as const,
          completedAt: undefined,
          updatedAt: now,
        };

        if (contextUserId) {
          console.log('📡 Actualizando en Supabase...');
          await taskService.updateTask(id, updates);
        }

        // Actualizar estado local
        setTasks(prev =>
          prev.map(t =>
            t.id === id
              ? { ...t, status: 'pending' as const, completedAt: undefined, updatedAt: now }
              : t
          )
        );
      } catch (err: any) {
        const errorMsg = err.message || 'Error restaurando tarea';
        setError(errorMsg);
        console.error('❌ Error restoring task:', errorMsg);
        throw err;
      }
    },
    [contextUserId]
  );

  /**
   * Toggle favorito
   */
  const toggleFavorite = useCallback(
    async (id: string) => {
      try {
        setError(null);
        const task = tasks.find(t => t.id === id);
        if (!task) return;

        const newIsFavorite = !task.isFavorite;
        console.log('⭐ Toggling favorite for task:', id, 'to', newIsFavorite);

        const updates = {
          isFavorite: newIsFavorite,
          updatedAt: new Date(),
        };

        if (contextUserId) {
          console.log('📡 Actualizando en Supabase...');
          await taskService.updateTask(id, updates);
        }

        // Actualizar estado local
        setTasks(prev =>
          prev.map(t =>
            t.id === id
              ? { ...t, isFavorite: newIsFavorite, updatedAt: new Date() }
              : t
          )
        );
      } catch (err: any) {
        const errorMsg = err.message || 'Error actualizando favorito';
        setError(errorMsg);
        console.error('❌ Error toggling favorite:', errorMsg);
        throw err;
      }
    },
    [tasks, contextUserId]
  );

  return {
    // Data
    tasks,
    stats,
    isLoading,
    error,

    // Actions
    addTask,
    updateTask,
    deleteTask,
    completeTask,
    restoreTask,
    toggleFavorite,
  };
}
