import { useState, useEffect, useCallback } from 'react';
import type { Task } from '@/types';
import { tasksService } from '@/services/tasks/tasksService';

interface TaskStats {
  total: number;
  pending: number;
  inProgress: number;
  completed: number;
  overdue: number;
  productivity: number;
  avgTimePerTask: number;
}

interface UseTasksAdvancedReturn {
  tasks: Task[];
  loading: boolean;
  error: string | null;
  stats: TaskStats;
  createTask: (data: any) => Promise<void>;
  updateTask: (id: string, data: any) => Promise<void>;
  deleteTask: (id: string) => Promise<void>;
  completeTask: (id: string) => Promise<void>;
  logTime: (id: string, minutes: number) => Promise<void>;
  refreshTasks: () => Promise<void>;
  filterTasks: (filters: any) => Promise<void>;
}

export function useTasksAdvanced(): UseTasksAdvancedReturn {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const refreshTasks = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await tasksService.getTasks();
      // Ensure data is always an array
      setTasks(Array.isArray(data) ? data : []);
    } catch (err) {
      // Silently handle errors and set empty array
      console.error('Error refreshing tasks:', err);
      setTasks([]);
      setError(null); // Don't show error to user on initial load
    } finally {
      setLoading(false);
    }
  }, []);

  const createTask = useCallback(async (data: any) => {
    setLoading(true);
    try {
      const newTask = await tasksService.createTask(data);
      setTasks((prev) => [...prev, newTask]);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Error desconocido';
      setError(msg);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const updateTask = useCallback(async (id: string, data: any) => {
    setLoading(true);
    try {
      const updated = await tasksService.updateTask(id, data);
      setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)));
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Error desconocido';
      setError(msg);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const deleteTask = useCallback(async (id: string) => {
    setLoading(true);
    try {
      await tasksService.deleteTask(id);
      setTasks((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Error desconocido';
      setError(msg);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const completeTask = useCallback(async (id: string) => {
    await updateTask(id, { status: 'completed' });
  }, [updateTask]);

  const logTime = useCallback(async (id: string, minutes: number) => {
    setLoading(true);
    try {
      const updated = await tasksService.logTime(id, minutes);
      setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)));
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Error desconocido';
      setError(msg);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const filterTasks = useCallback(async (filters: any) => {
    setLoading(true);
    try {
      const data = await tasksService.getTasks(filters);
      setTasks(data);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Error desconocido';
      setError(msg);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshTasks();
  }, [refreshTasks]);

  const stats: TaskStats = {
    total: tasks.length,
    pending: tasks.filter((t) => t.status === 'pending').length,
    inProgress: tasks.filter((t) => t.status === 'in_progress').length,
    completed: tasks.filter((t) => t.status === 'completed').length,
    overdue: tasks.filter(
      (t) => t.due_date && new Date(t.due_date) < new Date() && t.status !== 'completed'
    ).length,
    productivity:
      tasks.length > 0
        ? Math.round(
            (tasks.filter((t) => t.status === 'completed').length / tasks.length) * 100
          )
        : 0,
    avgTimePerTask:
      tasks.filter((t) => t.timeSpentMinutes > 0).length > 0
        ? Math.round(
            tasks.reduce((sum, t) => sum + t.timeSpentMinutes, 0) /
              tasks.filter((t) => t.timeSpentMinutes > 0).length
          )
        : 0,
  };

  return {
    tasks,
    loading,
    error,
    stats,
    createTask,
    updateTask,
    deleteTask,
    completeTask,
    logTime,
    refreshTasks,
    filterTasks,
  };
}
