/**
 * @file taskService.ts
 * @description Task management service for CRUD operations
 * Handles all task operations with Supabase
 */

import { supabase } from '@/lib/supabase-client';
import {
  Task,
  TaskWithRelations,
  CreateTaskRequest,
  UpdateTaskRequest,
  BulkUpdateTasksRequest,
  TaskFilter,
  PaginatedTasks,
} from '@/types/task';

/**
 * Task Service Class
 * Handles all task-related database operations
 */
export class TaskService {
  private static readonly TABLE = 'tasks';
  private static readonly RELATIONS_TABLE = 'task_relations';
  private static readonly TAGS_TABLE = 'task_tags';
  private static readonly SUBTASKS_TABLE = 'task_subtasks';
  private static readonly REMINDERS_TABLE = 'task_reminders';
  private static readonly COMMENTS_TABLE = 'task_comments';
  private static readonly ATTACHMENTS_TABLE = 'task_attachments';
  private static readonly CHECKLISTS_TABLE = 'task_checklists';
  private static readonly DEPENDENCIES_TABLE = 'task_dependencies';

  /**
   * Get all tasks with pagination and filters
   */
  static async getTasks(
    userId: string,
    filters?: TaskFilter,
    page: number = 1,
    pageSize: number = 50,
    sortBy: string = 'due_date',
    sortOrder: 'asc' | 'desc' = 'asc'
  ): Promise<PaginatedTasks> {
    try {
      let query = supabase
        .from(this.TABLE)
        .select('*', { count: 'exact' })
        .eq('user_id', userId)
        .is('deleted_at', null)
        .order(sortBy, { ascending: sortOrder === 'asc' });

      // Apply filters
      if (filters) {
        if (filters.status && filters.status.length > 0) {
          query = query.in('status', filters.status);
        }
        if (filters.priority && filters.priority.length > 0) {
          query = query.in('priority', filters.priority);
        }
        if (filters.category && filters.category.length > 0) {
          query = query.in('category', filters.category);
        }
        if (filters.projectId && filters.projectId.length > 0) {
          query = query.in('project_id', filters.projectId);
        }
        if (filters.isFavorite !== undefined) {
          query = query.eq('is_favorite', filters.isFavorite);
        }
        if (filters.isOverdue !== undefined && filters.isOverdue) {
          const today = new Date().toISOString().split('T')[0];
          query = query
            .lt('due_date', today)
            .neq('status', 'completed')
            .neq('status', 'cancelled');
        }
        if (filters.search) {
          query = query.or(`title.ilike.%${filters.search}%,description.ilike.%${filters.search}%`);
        }
        if (filters.due_date) {
          query = query
            .gte('due_date', filters.due_date.from.toISOString())
            .lte('due_date', filters.due_date.to.toISOString());
        }
      }

      // Apply pagination
      const start = (page - 1) * pageSize;
      query = query.range(start, start + pageSize - 1);

      const { data, error, count } = await query;

      if (error) throw error;

      const total = count || 0;
      const totalPages = Math.ceil(total / pageSize);

      return {
        data: data as Task[],
        total,
        page,
        pageSize,
        totalPages,
        hasNextPage: page < totalPages,
        hasPreviousPage: page > 1,
      };
    } catch (error) {
      console.error('Error fetching tasks:', error);
      throw error;
    }
  }

  /**
   * Get a single task with all relations
   */
  static async getTaskWithRelations(taskId: string): Promise<TaskWithRelations | null> {
    try {
      const { data: task, error: taskError } = await supabase
        .from(this.TABLE)
        .select('*')
        .eq('id', taskId)
        .is('deleted_at', null)
        .single();

      if (taskError || !task) return null;

      // Fetch related data
      const [tags, subtasks, reminders, checklists, attachments, comments, dependencies] =
        await Promise.all([
          supabase.from(this.TAGS_TABLE).select('*').eq('task_id', taskId),
          supabase.from(this.SUBTASKS_TABLE).select('*').eq('task_id', taskId),
          supabase.from(this.REMINDERS_TABLE).select('*').eq('task_id', taskId),
          supabase.from(this.CHECKLISTS_TABLE).select('*').eq('task_id', taskId),
          supabase.from(this.ATTACHMENTS_TABLE).select('*').eq('task_id', taskId),
          supabase.from(this.COMMENTS_TABLE).select('*').eq('task_id', taskId),
          supabase.from(this.DEPENDENCIES_TABLE).select('*').eq('task_id', taskId),
        ]);

      return {
        ...task,
        tags: tags.data || [],
        subtasks: subtasks.data || [],
        reminders: reminders.data || [],
        checklists: checklists.data || [],
        attachments: attachments.data || [],
        comments: comments.data || [],
        dependencies: dependencies.data || [],
        relations: null as any,
      } as TaskWithRelations;
    } catch (error) {
      console.error('Error fetching task with relations:', error);
      throw error;
    }
  }

  /**
   * Create a new task
   */
  static async createTask(userId: string, taskData: CreateTaskRequest): Promise<Task> {
    try {
      const { data, error } = await supabase
        .from(this.TABLE)
        .insert([
          {
            user_id: userId,
            title: taskData.title,
            description: taskData.description,
            due_date: taskData.due_date,
            priority: taskData.priority,
            category: taskData.category,
            color: taskData.color || '#0ea5e9',
            estimated_time_minutes: taskData.estimatedTimeMinutes,
            project_id: taskData.projectId,
          },
        ])
        .select()
        .single();

      if (error) throw error;

      // Add tags if provided
      if (taskData.tags && taskData.tags.length > 0) {
        const tagRecords = taskData.tags.map((tag) => ({
          task_id: data.id,
          tag,
          color: '#e5e7eb',
        }));
        await supabase.from(this.TAGS_TABLE).insert(tagRecords);
      }

      // Add reminders if provided
      if (taskData.reminders && taskData.reminders.length > 0) {
        const reminderRecords = taskData.reminders.map((reminder) => ({
          task_id: data.id,
          ...reminder,
        }));
        await supabase.from(this.REMINDERS_TABLE).insert(reminderRecords);
      }

      return data as Task;
    } catch (error) {
      console.error('Error creating task:', error);
      throw error;
    }
  }

  /**
   * Update an existing task
   */
  static async updateTask(taskId: string, updates: UpdateTaskRequest): Promise<Task> {
    try {
      const updateData: Record<string, any> = {};

      // Map camelCase to snake_case
      Object.entries(updates).forEach(([key, value]) => {
        if (value !== undefined) {
          const snakeKey = key.replace(/[A-Z]/g, (letter) => `_${letter.toLowerCase()}`);
          updateData[snakeKey] = value;
        }
      });

      updateData['updated_at'] = new Date().toISOString();

      const { data, error } = await supabase
        .from(this.TABLE)
        .update(updateData)
        .eq('id', taskId)
        .select()
        .single();

      if (error) throw error;

      return data as Task;
    } catch (error) {
      console.error('Error updating task:', error);
      throw error;
    }
  }

  /**
   * Delete a task (soft delete)
   */
  static async deleteTask(taskId: string): Promise<void> {
    try {
      const { error } = await supabase
        .from(this.TABLE)
        .update({ deleted_at: new Date().toISOString() })
        .eq('id', taskId);

      if (error) throw error;
    } catch (error) {
      console.error('Error deleting task:', error);
      throw error;
    }
  }

  /**
   * Permanently delete a task
   */
  static async permanentlyDeleteTask(taskId: string): Promise<void> {
    try {
      const { error } = await supabase.from(this.TABLE).delete().eq('id', taskId);

      if (error) throw error;
    } catch (error) {
      console.error('Error permanently deleting task:', error);
      throw error;
    }
  }

  /**
   * Bulk update tasks
   */
  static async bulkUpdateTasks(request: BulkUpdateTasksRequest): Promise<void> {
    try {
      for (const taskId of request.taskIds) {
        await this.updateTask(taskId, request.updates);
      }
    } catch (error) {
      console.error('Error bulk updating tasks:', error);
      throw error;
    }
  }

  /**
   * Add a subtask
   */
  static async addSubtask(
    taskId: string,
    title: string,
    description?: string
  ): Promise<any> {
    try {
      // Get current subtask count to set orderIndex
      const { data: subtasks } = await supabase
        .from(this.SUBTASKS_TABLE)
        .select('*')
        .eq('task_id', taskId);

      const orderIndex = (subtasks?.length || 0) + 1;

      const { data, error } = await supabase
        .from(this.SUBTASKS_TABLE)
        .insert([
          {
            task_id: taskId,
            title,
            description,
            order_index: orderIndex,
          },
        ])
        .select()
        .single();

      if (error) throw error;

      return data;
    } catch (error) {
      console.error('Error adding subtask:', error);
      throw error;
    }
  }

  /**
   * Toggle subtask completion
   */
  static async toggleSubtask(subtaskId: string, isCompleted: boolean): Promise<any> {
    try {
      const { data, error } = await supabase
        .from(this.SUBTASKS_TABLE)
        .update({
          is_completed: isCompleted,
          completed_at: isCompleted ? new Date().toISOString() : null,
        })
        .eq('id', subtaskId)
        .select()
        .single();

      if (error) throw error;

      return data;
    } catch (error) {
      console.error('Error toggling subtask:', error);
      throw error;
    }
  }

  /**
   * Add a tag to task
   */
  static async addTag(taskId: string, tag: string, color?: string): Promise<any> {
    try {
      const { data, error } = await supabase
        .from(this.TAGS_TABLE)
        .insert([
          {
            task_id: taskId,
            tag,
            color: color || '#e5e7eb',
          },
        ])
        .select()
        .single();

      if (error) throw error;

      return data;
    } catch (error) {
      console.error('Error adding tag:', error);
      throw error;
    }
  }

  /**
   * Remove a tag from task
   */
  static async removeTag(taskId: string, tag: string): Promise<void> {
    try {
      const { error } = await supabase
        .from(this.TAGS_TABLE)
        .delete()
        .eq('task_id', taskId)
        .eq('tag', tag);

      if (error) throw error;
    } catch (error) {
      console.error('Error removing tag:', error);
      throw error;
    }
  }

  /**
   * Add a comment to task
   */
  static async addComment(taskId: string, authorId: string, content: string): Promise<any> {
    try {
      const { data, error } = await supabase
        .from(this.COMMENTS_TABLE)
        .insert([
          {
            task_id: taskId,
            author_id: authorId,
            content,
          },
        ])
        .select()
        .single();

      if (error) throw error;

      return data;
    } catch (error) {
      console.error('Error adding comment:', error);
      throw error;
    }
  }

  /**
   * Complete a task
   */
  static async completeTask(taskId: string, timeSpentMinutes?: number): Promise<Task> {
    try {
      const updates: UpdateTaskRequest = {
        status: 'completed',
        timeSpentMinutes: timeSpentMinutes,
      };

      return this.updateTask(taskId, updates);
    } catch (error) {
      console.error('Error completing task:', error);
      throw error;
    }
  }

  /**
   * Favorite/unfavorite a task
   */
  static async toggleFavorite(taskId: string, isFavorite: boolean): Promise<Task> {
    try {
      const updates: UpdateTaskRequest = {
        isFavorite,
      };

      return this.updateTask(taskId, updates);
    } catch (error) {
      console.error('Error toggling favorite:', error);
      throw error;
    }
  }

  /**
   * Get task statistics
   */
  static async getTaskStatistics(userId: string): Promise<any> {
    try {
      const today = new Date().toISOString().split('T')[0];

      const [
        { data: allTasks },
        { data: completedTasks },
        { data: overdueTasks },
        { data: completedToday },
      ] = await Promise.all([
        supabase
          .from(this.TABLE)
          .select('*', { count: 'exact' })
          .eq('user_id', userId)
          .is('deleted_at', null),
        supabase
          .from(this.TABLE)
          .select('*', { count: 'exact' })
          .eq('user_id', userId)
          .eq('status', 'completed')
          .is('deleted_at', null),
        supabase
          .from(this.TABLE)
          .select('*', { count: 'exact' })
          .eq('user_id', userId)
          .lt('due_date', today)
          .neq('status', 'completed')
          .is('deleted_at', null),
        supabase
          .from(this.TABLE)
          .select('*')
          .eq('user_id', userId)
          .eq('status', 'completed')
          .eq('completed_at', `gte.${today}`)
          .is('deleted_at', null),
      ]);

      const totalTasks = allTasks?.length || 0;
      const completedCount = completedTasks?.length || 0;
      const overdueCount = overdueTasks?.length || 0;
      const completedTodayCount = completedToday?.length || 0;

      return {
        totalTasks,
        completedTasks: completedCount,
        pendingTasks: totalTasks - completedCount,
        overdueTasks: overdueCount,
        completionRate: totalTasks > 0 ? completedCount / totalTasks : 0,
        tasksCompletedToday: completedTodayCount,
      };
    } catch (error) {
      console.error('Error getting task statistics:', error);
      throw error;
    }
  }
}
