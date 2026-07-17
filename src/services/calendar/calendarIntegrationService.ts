/**
 * @file calendarIntegrationService.ts
 * @description Service for automatic synchronization of all modules with the calendar
 * This is the "Convergence Center" where all user activities are integrated
 *
 * Integrates with:
 * - Tasks (due dates become calendar events)
 * - Habits (daily logs become calendar events)
 * - Finance (payments, income, savings milestones)
 * - University (classes, exams, assignments)
 * - CRM (meetings, calls, visits)
 * - Objectives (milestones, deadlines)
 */

import { createClient } from '@supabase/supabase-js';
import {
  CalendarEvent,
  CalendarEventInput,
  EventType,
  EventPriority,
  EventStatus,
  RecurrencePattern,
} from '@/types';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
const supabase = createClient(supabaseUrl, supabaseKey);

// ============================================================================
// PART 1: TASK INTEGRATION
// ============================================================================

/**
 * Synchronize tasks to calendar
 * Creates calendar events for all tasks with due dates
 */
export async function syncTasksToCalendar(
  userId: string,
  startDate: Date,
  endDate: Date
): Promise<CalendarEvent[]> {
  try {
    console.log('🔄 Syncing tasks to calendar...');

    const startStr = startDate.toISOString().split('T')[0];
    const endStr = endDate.toISOString().split('T')[0];

    // Get tasks from database
    const { data: tasks, error } = await supabase
      .from('tasks')
      .select('*')
      .eq('user_id', userId)
      .gte('due_date', startStr)
      .lte('due_date', endStr)
      .neq('status', 'archived');

    if (error) throw error;

    if (!tasks || tasks.length === 0) {
      console.log('ℹ️ No tasks found in date range');
      return [];
    }

    const createdEvents: CalendarEvent[] = [];

    for (const task of tasks) {
      if (!task.due_date) continue;

      try {
        const event = await createCalendarEventFromTask(userId, task);
        createdEvents.push(event);
      } catch (err) {
        console.error(`Failed to sync task ${task.id}:`, err);
      }
    }

    console.log(`✅ Synced ${createdEvents.length} tasks to calendar`);
    return createdEvents;
  } catch (error) {
    console.error('❌ Error syncing tasks to calendar:', error);
    throw error;
  }
}

/**
 * Create calendar event from task
 * Called when a new task is created or updated
 */
export async function createCalendarEventFromTask(
  userId: string,
  task: any
): Promise<CalendarEvent> {
  try {
    // Check if event already exists
    const { data: existing } = await supabase
      .from('events')
      .select('id')
      .eq('user_id', userId)
      .eq('linked_module_id', task.id)
      .eq('linked_module_type', 'task')
      .single();

    if (existing) {
      // Update existing event
      return updateCalendarEventFromTask(userId, task);
    }

    // Determine color based on priority
    const priorityColorMap: Record<string, string> = {
      low: '#10B981',
      medium: '#F59E0B',
      high: '#EF4444',
      urgent: '#7C3AED',
    };

    // Determine status mapping
    const statusMap: Record<string, EventStatus> = {
      pending: EventStatus.SCHEDULED,
      'in-progress': EventStatus.IN_PROGRESS,
      completed: EventStatus.COMPLETED,
      cancelled: EventStatus.CANCELLED,
    };

    const eventData: CalendarEventInput = {
      title: task.title,
      description: task.description,
      type: EventType.TASK,
      category: task.category || 'Tasks',
      color: priorityColorMap[task.priority] || '#8B5CF6',
      startDate: task.due_date,
      endDate: task.due_date,
      isAllDay: true,
      priority: (task.priority as EventPriority) || EventPriority.MEDIUM,
      status: statusMap[task.status] || EventStatus.SCHEDULED,
      linkedModuleId: task.id,
      linkedModuleType: 'task',
      tags: task.tags || [],
    };

    // Create the event
    const { data, error } = await supabase
      .from('events')
      .insert([
        {
          user_id: userId,
          title: eventData.title,
          description: eventData.description,
          type: eventData.type,
          category: eventData.category,
          color: eventData.color,
          start_date: eventData.startDate,
          end_date: eventData.endDate,
          is_all_day: eventData.isAllDay,
          priority: eventData.priority,
          status: eventData.status,
          linked_module_id: eventData.linkedModuleId,
          linked_module_type: eventData.linkedModuleType,
          tags: eventData.tags,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        },
      ])
      .select()
      .single();

    if (error) throw error;

    console.log(`✅ Created calendar event for task: ${task.title}`);
    return transformDatabaseEvent(data);
  } catch (error) {
    console.error('❌ Error creating calendar event from task:', error);
    throw error;
  }
}

/**
 * Update calendar event when task changes
 */
export async function updateCalendarEventFromTask(
  userId: string,
  task: any
): Promise<CalendarEvent> {
  try {
    const priorityColorMap: Record<string, string> = {
      low: '#10B981',
      medium: '#F59E0B',
      high: '#EF4444',
      urgent: '#7C3AED',
    };

    const statusMap: Record<string, EventStatus> = {
      pending: EventStatus.SCHEDULED,
      'in-progress': EventStatus.IN_PROGRESS,
      completed: EventStatus.COMPLETED,
      cancelled: EventStatus.CANCELLED,
    };

    const { data, error } = await supabase
      .from('events')
      .update({
        title: task.title,
        description: task.description,
        start_date: task.due_date,
        end_date: task.due_date,
        color: priorityColorMap[task.priority] || '#8B5CF6',
        priority: task.priority,
        status: statusMap[task.status] || EventStatus.SCHEDULED,
        updated_at: new Date().toISOString(),
      })
      .eq('user_id', userId)
      .eq('linked_module_id', task.id)
      .eq('linked_module_type', 'task')
      .select()
      .single();

    if (error) throw error;

    console.log(`✅ Updated calendar event for task: ${task.title}`);
    return transformDatabaseEvent(data);
  } catch (error) {
    console.error('❌ Error updating calendar event from task:', error);
    throw error;
  }
}

/**
 * Delete calendar event when task is deleted
 */
export async function deleteCalendarEventFromTask(
  userId: string,
  taskId: string
): Promise<void> {
  try {
    const { error } = await supabase
      .from('events')
      .update({ deleted_at: new Date().toISOString() })
      .eq('user_id', userId)
      .eq('linked_module_id', taskId)
      .eq('linked_module_type', 'task');

    if (error) throw error;

    console.log('✅ Deleted calendar event for task');
  } catch (error) {
    console.error('❌ Error deleting calendar event from task:', error);
    throw error;
  }
}

// ============================================================================
// PART 2: HABIT INTEGRATION
// ============================================================================

/**
 * Synchronize habits to calendar
 * Creates events for each completed habit log
 */
export async function syncHabitsToCalendar(
  userId: string,
  startDate: Date,
  endDate: Date
): Promise<CalendarEvent[]> {
  try {
    console.log('🔄 Syncing habits to calendar...');

    const startStr = startDate.toISOString().split('T')[0];
    const endStr = endDate.toISOString().split('T')[0];

    // Get habits
    const { data: habits, error: habitsError } = await supabase
      .from('habits')
      .select('*')
      .eq('user_id', userId);

    if (habitsError) throw habitsError;

    if (!habits || habits.length === 0) {
      console.log('ℹ️ No habits found');
      return [];
    }

    const createdEvents: CalendarEvent[] = [];

    for (const habit of habits) {
      try {
        // Get completions for this habit in date range
        const { data: logs, error: logsError } = await supabase
          .from('habit_completions')
          .select('*')
          .eq('habit_id', habit.id);

        if (logsError) throw logsError;

        // Filter by date range in memory
        const filteredLogs = logs?.filter((log: any) => {
          const logDate = log.completed_date;
          return logDate >= startStr && logDate <= endStr;
        }) || [];

        if (!filteredLogs || filteredLogs.length === 0) continue;

        for (const log of filteredLogs) {
          try {
            const event = await createDailyHabitEvent(userId, habit, log);
            createdEvents.push(event);
          } catch (err) {
            console.error(`Failed to create habit event for ${habit.id}:`, err);
          }
        }
      } catch (err) {
        console.error(`Failed to process habit ${habit.id}:`, err);
      }
    }

    console.log(`✅ Synced ${createdEvents.length} habit logs to calendar`);
    return createdEvents;
  } catch (error) {
    console.error('⚠️ Error syncing habits to calendar:', error);
    return []; // Return empty array instead of throwing
  }
}

/**
 * Create daily habit event in calendar
 */
export async function createDailyHabitEvent(
  userId: string,
  habit: any,
  log?: any
): Promise<CalendarEvent> {
  try {
    const logDate = log?.completed_date || new Date().toISOString().split('T')[0];

    // Check if event exists
    const { data: existingEvents } = await supabase
      .from('events')
      .select('*')
      .eq('user_id', userId)
      .eq('linked_module_id', habit.id)
      .eq('linked_module_type', 'habit');

    // Filtrar por fecha en memoria
    const existing = existingEvents?.find((e: any) => e.start_date === logDate);
    if (existing) return transformDatabaseEvent(existing);

    const eventData: CalendarEventInput = {
      title: `${habit.emoji || '🎯'} ${habit.title}`,
      type: EventType.HABIT,
      category: habit.category || 'Habits',
      color: habit.color || '#10B981',
      startDate: logDate,
      endDate: logDate,
      isAllDay: true,
      priority: EventPriority.MEDIUM,
      status: log ? EventStatus.COMPLETED : EventStatus.SCHEDULED,
      linkedModuleId: habit.id,
      linkedModuleType: 'habit',
      tags: [habit.category, 'daily'],
    };

    const { data, error } = await supabase
      .from('events')
      .insert([
        {
          user_id: userId,
          title: eventData.title,
          type: eventData.type,
          category: eventData.category,
          color: eventData.color,
          start_date: eventData.startDate,
          end_date: eventData.endDate,
          is_all_day: eventData.isAllDay,
          priority: eventData.priority,
          status: eventData.status,
          linked_module_id: eventData.linkedModuleId,
          linked_module_type: eventData.linkedModuleType,
          tags: eventData.tags,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        },
      ])
      .select()
      .single();

    if (error) throw error;

    console.log(`✅ Created calendar event for habit: ${habit.title}`);
    return transformDatabaseEvent(data);
  } catch (error) {
    console.error('❌ Error creating daily habit event:', error);
    throw error;
  }
}

/**
 * Mark habit as completed in calendar
 */
export async function markHabitInCalendar(
  userId: string,
  habitId: string,
  date: Date,
  completed: boolean
): Promise<void> {
  try {
    const dateStr = date.toISOString().split('T')[0];

    // Obtener el evento sin filtrar por fecha (para evitar 406)
    const { data: existingEvents } = await supabase
      .from('events')
      .select('id')
      .eq('user_id', userId)
      .eq('linked_module_id', habitId)
      .eq('linked_module_type', 'habit');

    // Filtrar por fecha en memoria
    const targetEvent = existingEvents?.find((e: any) => e.start_date === dateStr);
    if (!targetEvent) {
      console.log('⚠️ Event not found for update');
      return;
    }

    const { error } = await supabase
      .from('events')
      .update({
        status: completed ? EventStatus.COMPLETED : EventStatus.SCHEDULED,
        updated_at: new Date().toISOString(),
      })
      .eq('id', targetEvent.id);

    if (error) throw error;

    console.log(`✅ Updated habit event status for ${dateStr}`);
  } catch (error) {
    console.error('❌ Error marking habit in calendar:', error);
    throw error;
  }
}

// ============================================================================
// PART 3: FINANCE INTEGRATION
// ============================================================================

/**
 * Synchronize finance events to calendar
 */
export async function syncFinanceEventsToCalendar(
  userId: string,
  startDate: Date,
  endDate: Date
): Promise<CalendarEvent[]> {
  try {
    console.log('🔄 Syncing finance events to calendar...');

    const startStr = startDate.toISOString().split('T')[0];
    const endStr = endDate.toISOString().split('T')[0];

    // Get movements
    const { data: movements, error } = await supabase
      .from('movements')
      .select('*')
      .eq('user_id', userId)
      .gte('date', startStr)
      .lte('date', endStr);

    if (error) throw error;

    if (!movements || movements.length === 0) {
      console.log('ℹ️ No finance events found');
      return [];
    }

    const createdEvents: CalendarEvent[] = [];

    for (const movement of movements) {
      try {
        const event = await createFinanceEvent(userId, movement);
        createdEvents.push(event);
      } catch (err) {
        console.error(`Failed to sync movement ${movement.id}:`, err);
      }
    }

    console.log(`✅ Synced ${createdEvents.length} finance events to calendar`);
    return createdEvents;
  } catch (error) {
    console.error('❌ Error syncing finance events to calendar:', error);
    throw error;
  }
}

/**
 * Create finance event
 */
export async function createFinanceEvent(
  userId: string,
  movement: any
): Promise<CalendarEvent> {
  try {
    // Check if event exists - get all without filters to avoid 406 error
    const { data: existingEvents } = await supabase
      .from('events')
      .select('*')
      .eq('user_id', userId)
      .eq('linked_module_id', movement.id)
      .eq('linked_module_type', 'finance');

    if (existingEvents && existingEvents.length > 0) {
      return transformDatabaseEvent(existingEvents[0]);
    }

    const isIncome = movement.type === 'income';
    const color = isIncome ? '#10B981' : '#EF4444'; // Green for income, red for expense

    const eventData: CalendarEventInput = {
      title: `${isIncome ? '+' : '-'} $${Math.abs(movement.amount)} - ${movement.category}`,
      type: EventType.FINANCE,
      category: movement.category || 'Finance',
      color: color,
      startDate: movement.date,
      endDate: movement.date,
      isAllDay: true,
      priority: EventPriority.MEDIUM,
      status: EventStatus.COMPLETED,
      linkedModuleId: movement.id,
      linkedModuleType: 'finance',
      description: movement.description,
      tags: [movement.type, movement.category],
    };

    const { data, error } = await supabase
      .from('events')
      .insert([
        {
          user_id: userId,
          title: eventData.title,
          description: eventData.description,
          type: eventData.type,
          category: eventData.category,
          color: eventData.color,
          start_date: eventData.startDate,
          end_date: eventData.endDate,
          is_all_day: eventData.isAllDay,
          priority: eventData.priority,
          status: eventData.status,
          linked_module_id: eventData.linkedModuleId,
          linked_module_type: eventData.linkedModuleType,
          tags: eventData.tags,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        },
      ])
      .select()
      .single();

    if (error) throw error;

    console.log(`✅ Created finance event: ${eventData.title}`);
    return transformDatabaseEvent(data);
  } catch (error) {
    console.error('❌ Error creating finance event:', error);
    throw error;
  }
}

// ============================================================================
// PART 4: UNIVERSITY INTEGRATION
// ============================================================================

/**
 * Synchronize university events to calendar
 */
export async function syncUniversityEventsToCalendar(userId: string): Promise<CalendarEvent[]> {
  try {
    console.log('🔄 Syncing university events to calendar...');

    // Get university events/classes/exams from database
    // This assumes you have a university_exams or classes table
    const { data: events, error } = await supabase
      .from('university_exams')
      .select('*')
      .eq('user_id', userId);

    if (error) throw error;

    if (!events || events.length === 0) {
      console.log('ℹ️ No university events found');
      return [];
    }

    const createdEvents: CalendarEvent[] = [];

    for (const event of events) {
      try {
        const calEvent = await createUniversityEvent(userId, event);
        createdEvents.push(calEvent);
      } catch (err) {
        console.error(`Failed to sync university event ${event.id}:`, err);
      }
    }

    console.log(`✅ Synced ${createdEvents.length} university events to calendar`);
    return createdEvents;
  } catch (error) {
    console.error('⚠️ Error syncing university events to calendar:', error);
    return []; // Return empty array instead of throwing
  }
}

/**
 * Create university event
 */
export async function createUniversityEvent(
  userId: string,
  event: any
): Promise<CalendarEvent> {
  try {
    // Check if event exists
    const { data: existing } = await supabase
      .from('events')
      .select('id')
      .eq('user_id', userId)
      .eq('linked_module_id', event.id)
      .eq('linked_module_type', 'university')
      .single();

    if (existing) return transformDatabaseEvent(existing);

    const eventTypeMap: Record<string, string> = {
      class: '📚',
      exam: '📝',
      workshop: '🛠️',
      assignment: '✏️',
    };

    const emoji = eventTypeMap[event.event_type] || '📚';

    const eventData: CalendarEventInput = {
      title: `${emoji} ${event.title}`,
      type: EventType.UNIVERSITY,
      category: event.subject || 'University',
      color: '#EF4444',
      startDate: event.start_date || event.date,
      endDate: event.end_date || event.date,
      startTime: event.start_time,
      endTime: event.end_time,
      isAllDay: !event.start_time,
      priority: EventPriority.HIGH,
      status: EventStatus.SCHEDULED,
      location: event.classroom,
      linkedModuleId: event.id,
      linkedModuleType: 'university',
      description: event.description,
      tags: [event.subject, event.event_type],
    };

    const { data, error } = await supabase
      .from('events')
      .insert([
        {
          user_id: userId,
          title: eventData.title,
          description: eventData.description,
          type: eventData.type,
          category: eventData.category,
          color: eventData.color,
          start_date: eventData.startDate,
          end_date: eventData.endDate,
          start_time: eventData.startTime,
          end_time: eventData.endTime,
          is_all_day: eventData.isAllDay,
          location: eventData.location,
          priority: eventData.priority,
          status: eventData.status,
          linked_module_id: eventData.linkedModuleId,
          linked_module_type: eventData.linkedModuleType,
          tags: eventData.tags,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        },
      ])
      .select()
      .single();

    if (error) throw error;

    console.log(`✅ Created university event: ${eventData.title}`);
    return transformDatabaseEvent(data);
  } catch (error) {
    console.error('❌ Error creating university event:', error);
    throw error;
  }
}

// ============================================================================
// PART 5: CRM INTEGRATION
// ============================================================================

/**
 * Synchronize CRM events to calendar
 */
export async function syncCRMEventsToCalendar(userId: string): Promise<CalendarEvent[]> {
  try {
    console.log('🔄 Syncing CRM events to calendar...');

    // Get meetings, calls, visits from database
    const { data: meetings, error } = await supabase
      .from('crm_activities')
      .select('*')
      .eq('user_id', userId);

    if (error) throw error;

    if (!meetings || meetings.length === 0) {
      console.log('ℹ️ No CRM events found');
      return [];
    }

    const createdEvents: CalendarEvent[] = [];

    for (const meeting of meetings) {
      try {
        const event = await createCRMEvent(userId, meeting);
        createdEvents.push(event);
      } catch (err) {
        console.error(`Failed to sync CRM event ${meeting.id}:`, err);
      }
    }

    console.log(`✅ Synced ${createdEvents.length} CRM events to calendar`);
    return createdEvents;
  } catch (error) {
    console.error('⚠️ Error syncing CRM events to calendar:', error);
    return []; // Return empty array instead of throwing
  }
}

/**
 * Create CRM event
 */
export async function createCRMEvent(userId: string, meeting: any): Promise<CalendarEvent> {
  try {
    // Check if event exists
    const { data: existing } = await supabase
      .from('events')
      .select('id')
      .eq('user_id', userId)
      .eq('linked_module_id', meeting.id)
      .eq('linked_module_type', 'crm')
      .single();

    if (existing) return transformDatabaseEvent(existing);

    const eventTypeMap: Record<string, string> = {
      meeting: '👥',
      call: '☎️',
      visit: '🚗',
      followup: '📞',
    };

    const emoji = eventTypeMap[meeting.event_type] || '👥';

    const eventData: CalendarEventInput = {
      title: `${emoji} ${meeting.title} - ${meeting.client_name}`,
      type: EventType.WORK,
      category: 'CRM',
      color: '#F59E0B',
      startDate: meeting.date,
      endDate: meeting.date,
      startTime: meeting.start_time,
      endTime: meeting.end_time,
      isAllDay: !meeting.start_time,
      priority: EventPriority.HIGH,
      status: EventStatus.SCHEDULED,
      location: meeting.location,
      linkedModuleId: meeting.id,
      linkedModuleType: 'crm',
      description: meeting.description,
      tags: [meeting.event_type, 'client', meeting.client_name],
    };

    const { data, error } = await supabase
      .from('events')
      .insert([
        {
          user_id: userId,
          title: eventData.title,
          description: eventData.description,
          type: eventData.type,
          category: eventData.category,
          color: eventData.color,
          start_date: eventData.startDate,
          end_date: eventData.endDate,
          start_time: eventData.startTime,
          end_time: eventData.endTime,
          is_all_day: eventData.isAllDay,
          location: eventData.location,
          priority: eventData.priority,
          status: eventData.status,
          linked_module_id: eventData.linkedModuleId,
          linked_module_type: eventData.linkedModuleType,
          tags: eventData.tags,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        },
      ])
      .select()
      .single();

    if (error) throw error;

    console.log(`✅ Created CRM event: ${eventData.title}`);
    return transformDatabaseEvent(data);
  } catch (error) {
    console.error('❌ Error creating CRM event:', error);
    throw error;
  }
}

// ============================================================================
// PART 6: OBJECTIVES INTEGRATION
// ============================================================================

/**
 * Synchronize objectives to calendar
 */
export async function syncObjectivesToCalendar(userId: string): Promise<CalendarEvent[]> {
  try {
    console.log('🔄 Syncing objectives to calendar...');

    // Get objectives from database
    const { data: objectives, error } = await supabase
      .from('habit_goals')
      .select('*')
      .eq('user_id', userId);

    if (error) throw error;

    if (!objectives || objectives.length === 0) {
      console.log('ℹ️ No objectives found');
      return [];
    }

    const createdEvents: CalendarEvent[] = [];

    for (const objective of objectives) {
      try {
        const event = await createObjectiveEvent(userId, objective);
        if (event) createdEvents.push(event);
      } catch (err) {
        console.error(`Failed to sync objective ${objective.id}:`, err);
      }
    }

    console.log(`✅ Synced ${createdEvents.length} objective events to calendar`);
    return createdEvents;
  } catch (error) {
    console.error('⚠️ Error syncing objectives to calendar:', error);
    return []; // Return empty array instead of throwing
  }
}

/**
 * Create objective event
 */
export async function createObjectiveEvent(
  userId: string,
  objective: any
): Promise<CalendarEvent | null> {
  try {
    if (!objective.target_date) {
      console.log(`ℹ️ Skipping objective ${objective.id} - no target date`);
      return null;
    }

    // Check if event exists
    const { data: existing } = await supabase
      .from('events')
      .select('id')
      .eq('user_id', userId)
      .eq('linked_module_id', objective.id)
      .eq('linked_module_type', 'objective')
      .single();

    if (existing) return transformDatabaseEvent(existing);

    const eventData: CalendarEventInput = {
      title: `🎯 ${objective.title}`,
      type: EventType.PERSONAL,
      category: 'Objectives',
      color: '#8B5CF6',
      startDate: objective.target_date,
      endDate: objective.target_date,
      isAllDay: true,
      priority: EventPriority.HIGH,
      status: objective.status === 'completed' ? EventStatus.COMPLETED : EventStatus.SCHEDULED,
      linkedModuleId: objective.id,
      linkedModuleType: 'objective',
      description: objective.description,
      tags: [objective.category || 'personal', 'objective'],
    };

    const { data, error } = await supabase
      .from('events')
      .insert([
        {
          user_id: userId,
          title: eventData.title,
          description: eventData.description,
          type: eventData.type,
          category: eventData.category,
          color: eventData.color,
          start_date: eventData.startDate,
          end_date: eventData.endDate,
          is_all_day: eventData.isAllDay,
          priority: eventData.priority,
          status: eventData.status,
          linked_module_id: eventData.linkedModuleId,
          linked_module_type: eventData.linkedModuleType,
          tags: eventData.tags,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        },
      ])
      .select()
      .single();

    if (error) throw error;

    console.log(`✅ Created objective event: ${eventData.title}`);
    return transformDatabaseEvent(data);
  } catch (error) {
    console.error('❌ Error creating objective event:', error);
    throw error;
  }
}

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

/**
 * Sync all modules at once
 */
export async function syncAllModulesToCalendar(
  userId: string,
  startDate: Date,
  endDate: Date
): Promise<{ [key: string]: CalendarEvent[] }> {
  try {
    console.log('🔄 Syncing all modules to calendar...');

    const results = await Promise.allSettled([
      syncTasksToCalendar(userId, startDate, endDate),
      syncHabitsToCalendar(userId, startDate, endDate),
      syncFinanceEventsToCalendar(userId, startDate, endDate),
      // Disabled until schema is fixed:
      // syncUniversityEventsToCalendar(userId),
      // syncCRMEventsToCalendar(userId),
      // syncObjectivesToCalendar(userId),
    ]);

    const syncResults = {
      tasks: results[0].status === 'fulfilled' ? results[0].value : [],
      habits: results[1].status === 'fulfilled' ? results[1].value : [],
      finance: results[2].status === 'fulfilled' ? results[2].value : [],
      university: [],
      crm: [],
      objectives: [],
    };

    console.log('✅ All modules synced to calendar');
    return syncResults;
  } catch (error) {
    console.error('❌ Error syncing all modules:', error);
    throw error;
  }
}

/**
 * Clean up orphaned events (whose module was deleted)
 */
export async function cleanupOrphanedEvents(userId: string): Promise<number> {
  try {
    console.log('🧹 Cleaning up orphaned events...');

    // Get all events with linked modules
    const { data: events, error: eventsError } = await supabase
      .from('events')
      .select('id, linked_module_id, linked_module_type')
      .eq('user_id', userId)
      .is('deleted_at', null);

    if (eventsError) throw eventsError;

    if (!events || events.length === 0) {
      console.log('ℹ️ No events to check');
      return 0;
    }

    let deletedCount = 0;

    for (const event of events) {
      if (!event.linked_module_id || !event.linked_module_type) continue;

      try {
        // Check if module exists
        const { count, error: countError } = await supabase
          .from(getTableNameForModuleType(event.linked_module_type))
          .select('id', { count: 'exact', head: true })
          .eq('id', event.linked_module_id);

        if (countError) {
          // Table doesn't exist or error, delete event
          await supabase
            .from('events')
            .update({ deleted_at: new Date().toISOString() })
            .eq('id', event.id);
          deletedCount++;
        } else if (count === 0) {
          // Module doesn't exist, delete event
          await supabase
            .from('events')
            .update({ deleted_at: new Date().toISOString() })
            .eq('id', event.id);
          deletedCount++;
        }
      } catch (err) {
        console.error(`Failed to check event ${event.id}:`, err);
      }
    }

    console.log(`✅ Cleaned up ${deletedCount} orphaned events`);
    return deletedCount;
  } catch (error) {
    console.error('❌ Error cleaning up orphaned events:', error);
    throw error;
  }
}

/**
 * Get table name for module type
 */
function getTableNameForModuleType(moduleType: string): string {
  const tableMap: Record<string, string> = {
    task: 'tasks',
    habit: 'habits',
    finance: 'movements',
    university: 'university_exams',
    crm: 'crm_activities',
    objective: 'habit_goals',
  };

  return tableMap[moduleType] || 'events';
}

/**
 * Transform database event to CalendarEvent
 */
function transformDatabaseEvent(data: any): CalendarEvent {
  return {
    id: data.id,
    userId: data.user_id,
    title: data.title,
    description: data.description,
    type: data.type,
    category: data.category,
    color: data.color,
    startDate: data.start_date,
    endDate: data.end_date,
    isAllDay: data.is_all_day,
    startTime: data.start_time,
    endTime: data.end_time,
    location: data.location,
    videoCallLink: data.video_call_link,
    participants: data.participants || [],
    tags: data.tags || [],
    priority: data.priority,
    status: data.status,
    recurrence: data.recurrence,
    recurrenceEndDate: data.recurrence_end_date,
    recurrenceCustomDays: data.recurrence_custom_days,
    reminders: data.reminders || [],
    attachments: data.attachments || [],
    linkedModuleId: data.linked_module_id,
    linkedModuleType: data.linked_module_type,
    isExternalSync: data.is_external_sync,
    externalId: data.external_id,
    notes: data.notes,
    createdAt: data.created_at,
    updatedAt: data.updated_at,
    deletedAt: data.deleted_at,
  };
}
