/**
 * @file services/tasks/tasksService.ts
 * @description Servicio completo de gestión de tareas
 */

import type { Task, TaskStatus, TaskPriority, TaskType } from '@/types';

interface CreateTaskInput {
  title: string;
  description?: string;
  type: TaskType;
  priority?: TaskPriority;
  due_date?: string;
  dueTime?: string;
  estimatedTimeMinutes?: number;
  category?: string;
  tags?: string[];
  color?: string;
}

interface UpdateTaskInput {
  title?: string;
  description?: string;
  status?: TaskStatus;
  priority?: TaskPriority;
  due_date?: string;
  timeSpentMinutes?: number;
}

interface FilterOptions {
  status?: TaskStatus[];
  priority?: TaskPriority[];
  type?: TaskType[];
  categories?: string[];
  tags?: string[];
  dueSoon?: boolean;
  overdue?: boolean;
  search?: string;
}


export const tasksService = {
  /**
   * Obtener todas las tareas del usuario
   */
  async getTasks(filters?: FilterOptions): Promise<Task[]> {
    try {
      const params = new URLSearchParams();
      if (filters) {
        if (filters.status) params.append('status', filters.status.join(','));
        if (filters.priority) params.append('priority', filters.priority.join(','));
        if (filters.type) params.append('type', filters.type.join(','));
        if (filters.dueSoon) params.append('dueSoon', 'true');
        if (filters.overdue) params.append('overdue', 'true');
        if (filters.search) params.append('search', filters.search);
      }

      const response = await fetch(`/api/tasks?${params.toString()}`, {
        method: 'GET',
        credentials: 'include',
      });

      const data = await response.json();

      if (data && data.data && Array.isArray(data.data)) {
        return data.data;
      }

      return [];
    } catch (error) {
      console.error('Error in getTasks:', error);
      return [];
    }
  },

  /**
   * Obtener una tarea específica
   */
  async getTaskById(id: string): Promise<Task> {
    try {
      const response = await fetch(`/api/tasks/${id}`, {
        method: 'GET',
        credentials: 'include',
      });

      if (!response.ok) throw new Error('Error fetching task');
      const data = await response.json();
      return data.data;
    } catch (error) {
      console.error('Error in getTaskById:', error);
      throw error;
    }
  },

  /**
   * Crear una nueva tarea
   */
  async createTask(input: CreateTaskInput): Promise<Task> {
    try {
      const cleanInput = Object.fromEntries(
        Object.entries(input).filter(([, value]) => value !== undefined)
      );

      const response = await fetch('/api/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(cleanInput),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Error creating task');
      }

      const data = await response.json();
      return data.data;
    } catch (error) {
      console.error('Error in createTask:', error);
      throw error;
    }
  },

  /**
   * Actualizar una tarea
   */
  async updateTask(id: string, input: UpdateTaskInput): Promise<Task> {
    try {
      const cleanInput = Object.fromEntries(
        Object.entries(input).filter(([, value]) => value !== undefined)
      );

      const response = await fetch(`/api/tasks/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(cleanInput),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Error updating task');
      }

      const data = await response.json();
      return data.data;
    } catch (error) {
      console.error('Error in updateTask:', error);
      throw error;
    }
  },

  /**
   * Marcar tarea como completada
   */
  async completeTask(id: string): Promise<Task> {
    return this.updateTask(id, { status: 'completed' as TaskStatus });
  },

  /**
   * Eliminar una tarea
   */
  async deleteTask(id: string): Promise<void> {
    try {
      const response = await fetch(`/api/tasks/${id}`, {
        method: 'DELETE',
        credentials: 'include',
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Error deleting task');
      }
    } catch (error) {
      console.error('Error in deleteTask:', error);
      throw error;
    }
  },

  /**
   * Registrar tiempo invertido en una tarea
   */
  async logTime(id: string, minutes: number): Promise<Task> {
    try {
      const response = await fetch(`/api/tasks/${id}/time`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ minutes }),
      });

      if (!response.ok) throw new Error('Error logging time');
      const data = await response.json();
      return data.data;
    } catch (error) {
      console.error('Error in logTime:', error);
      throw error;
    }
  },

  /**
   * Obtener tareas por rango de fechas
   */
  async getTasksByDateRange(startDate: Date, endDate: Date): Promise<Task[]> {
    try {
      const params = new URLSearchParams({
        startDate: startDate.toISOString(),
        endDate: endDate.toISOString(),
      });

      const response = await fetch(`/api/tasks/range?${params.toString()}`, {
        method: 'GET',
        credentials: 'include',
      });

      if (!response.ok) throw new Error('Error fetching tasks by date range');
      const data = await response.json();
      return data.data || [];
    } catch (error) {
      console.error('Error in getTasksByDateRange:', error);
      return [];
    }
  },

  /**
   * Obtener tareas vencidas
   */
  async getOverdueTasks(): Promise<Task[]> {
    try {
      const response = await fetch('/api/tasks/overdue', {
        method: 'GET',
        credentials: 'include',
      });

      if (!response.ok) throw new Error('Error fetching overdue tasks');
      const data = await response.json();
      return data.data || [];
    } catch (error) {
      console.error('Error in getOverdueTasks:', error);
      return [];
    }
  },
};
