/**
 * @file calendarService.ts
 * @description Service for managing calendar events and operations
 */

import { createClient } from '@supabase/supabase-js';
import {
  CalendarEvent,
  CalendarEventInput,
  EventFilter,
  TimeBlock,
  CalendarSettings,
  EventConflict,
  RecurrencePattern,
  DEFAULT_CALENDAR_SETTINGS,
} from '@/types';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

const supabase = createClient(supabaseUrl, supabaseKey);

// ============================================================================
// CRUD OPERATIONS
// ============================================================================

/**
 * Get all events for a user in a date range
 */
export async function getEvents(
  userId: string,
  startDate: string,
  endDate: string,
  filters?: EventFilter
): Promise<CalendarEvent[]> {
  let query = supabase
    .from('events')
    .select('*')
    .eq('user_id', userId)
    .gte('start_date', startDate)
    .lte('end_date', endDate)
    .is('deleted_at', null)
    .order('start_date', { ascending: true });

  if (filters?.types && filters.types.length > 0) {
    query = query.in('type', filters.types);
  }

  if (filters?.categories && filters.categories.length > 0) {
    query = query.in('category', filters.categories);
  }

  if (filters?.statuses && filters.statuses.length > 0) {
    query = query.in('status', filters.statuses);
  }

  if (filters?.priorities && filters.priorities.length > 0) {
    query = query.in('priority', filters.priorities);
  }

  const { data, error } = await query;

  if (error) {
    throw new Error(`Error fetching events: ${error.message}`);
  }

  return (data as any[]).map(transformDatabaseEvent);
}

/**
 * Get a single event by ID
 */
export async function getEventById(eventId: string): Promise<CalendarEvent | null> {
  const { data, error } = await supabase
    .from('events')
    .select('*')
    .eq('id', eventId)
    .is('deleted_at', null)
    .single();

  if (error) {
    if (error.code === 'PGRST116') {
      return null; // Not found
    }
    throw new Error(`Error fetching event: ${error.message}`);
  }

  return transformDatabaseEvent(data);
}

/**
 * Create a new event
 */
export async function createEvent(
  userId: string,
  event: CalendarEventInput
): Promise<CalendarEvent> {
  // Validate no conflicts
  await validateNoConflicts(userId, event.startDate, event.endDate, event.startTime, event.endTime);

  const eventData = {
    user_id: userId,
    title: event.title,
    description: event.description,
    type: event.type,
    category: event.category,
    color: event.color,
    start_date: event.startDate,
    end_date: event.endDate,
    is_all_day: event.isAllDay,
    start_time: event.startTime,
    end_time: event.endTime,
    location: event.location,
    video_call_link: event.videoCallLink,
    participants: event.participants || [],
    tags: event.tags || [],
    priority: event.priority,
    status: event.status || 'scheduled',
    recurrence: event.recurrence || 'none',
    recurrence_end_date: event.recurrenceEndDate,
    recurrence_custom_days: event.recurrenceCustomDays,
    reminders: event.reminders || [],
    attachments: event.attachments || [],
    linked_module_id: event.linkedModuleId,
    linked_module_type: event.linkedModuleType,
    notes: event.notes,
  };

  const { data, error } = await supabase
    .from('events')
    .insert([eventData])
    .select()
    .single();

  if (error) {
    throw new Error(`Error creating event: ${error.message}`);
  }

  return transformDatabaseEvent(data);
}

/**
 * Update an event
 */
export async function updateEvent(
  eventId: string,
  updates: Partial<CalendarEventInput>
): Promise<CalendarEvent> {
  // If changing time, validate no conflicts
  if (updates.startDate || updates.startTime || updates.endDate || updates.endTime) {
    const event = await getEventById(eventId);
    if (event) {
      await validateNoConflicts(
        event.userId,
        updates.startDate || event.startDate,
        updates.endDate || event.endDate,
        updates.startTime || event.startTime,
        updates.endTime || event.endTime,
        eventId
      );
    }
  }

  const updateData = {
    ...(updates.title && { title: updates.title }),
    ...(updates.description !== undefined && { description: updates.description }),
    ...(updates.type && { type: updates.type }),
    ...(updates.category && { category: updates.category }),
    ...(updates.color && { color: updates.color }),
    ...(updates.startDate && { start_date: updates.startDate }),
    ...(updates.endDate && { end_date: updates.endDate }),
    ...(updates.isAllDay !== undefined && { is_all_day: updates.isAllDay }),
    ...(updates.startTime !== undefined && { start_time: updates.startTime }),
    ...(updates.endTime !== undefined && { end_time: updates.endTime }),
    ...(updates.location !== undefined && { location: updates.location }),
    ...(updates.videoCallLink !== undefined && { video_call_link: updates.videoCallLink }),
    ...(updates.participants && { participants: updates.participants }),
    ...(updates.tags && { tags: updates.tags }),
    ...(updates.priority && { priority: updates.priority }),
    ...(updates.status && { status: updates.status }),
    ...(updates.recurrence && { recurrence: updates.recurrence }),
    ...(updates.recurrenceEndDate !== undefined && { recurrence_end_date: updates.recurrenceEndDate }),
    ...(updates.recurrenceCustomDays && { recurrence_custom_days: updates.recurrenceCustomDays }),
    ...(updates.reminders && { reminders: updates.reminders }),
    ...(updates.notes !== undefined && { notes: updates.notes }),
    updated_at: new Date().toISOString(),
  };

  const { data, error } = await supabase
    .from('events')
    .update(updateData)
    .eq('id', eventId)
    .select()
    .single();

  if (error) {
    throw new Error(`Error updating event: ${error.message}`);
  }

  return transformDatabaseEvent(data);
}

/**
 * Delete an event (soft delete)
 */
export async function deleteEvent(eventId: string): Promise<void> {
  const { error } = await supabase
    .from('events')
    .update({ deleted_at: new Date().toISOString() })
    .eq('id', eventId);

  if (error) {
    throw new Error(`Error deleting event: ${error.message}`);
  }
}

/**
 * Duplicate an event
 */
export async function duplicateEvent(eventId: string): Promise<CalendarEvent> {
  const event = await getEventById(eventId);
  if (!event) {
    throw new Error('Event not found');
  }

  const { id, createdAt, updatedAt, deletedAt, ...eventData } = event;

  return createEvent(event.userId, {
    ...eventData,
    title: `${eventData.title} (Copy)`,
  });
}

// ============================================================================
// SEARCH OPERATIONS
// ============================================================================

/**
 * Search events by query
 */
export async function searchEvents(
  userId: string,
  query: string
): Promise<CalendarEvent[]> {
  const { data, error } = await supabase
    .from('events')
    .select('*')
    .eq('user_id', userId)
    .is('deleted_at', null)
    .or(`title.ilike.%${query}%,description.ilike.%${query}%,location.ilike.%${query}%`)
    .order('start_date', { ascending: true });

  if (error) {
    throw new Error(`Error searching events: ${error.message}`);
  }

  return (data as any[]).map(transformDatabaseEvent);
}

/**
 * Get events by type
 */
export async function getEventsByType(
  userId: string,
  type: string
): Promise<CalendarEvent[]> {
  const { data, error } = await supabase
    .from('events')
    .select('*')
    .eq('user_id', userId)
    .eq('type', type)
    .is('deleted_at', null)
    .order('start_date', { ascending: true });

  if (error) {
    throw new Error(`Error fetching events by type: ${error.message}`);
  }

  return (data as any[]).map(transformDatabaseEvent);
}

/**
 * Get events by category
 */
export async function getEventsByCategory(
  userId: string,
  category: string
): Promise<CalendarEvent[]> {
  const { data, error } = await supabase
    .from('events')
    .select('*')
    .eq('user_id', userId)
    .eq('category', category)
    .is('deleted_at', null)
    .order('start_date', { ascending: true });

  if (error) {
    throw new Error(`Error fetching events by category: ${error.message}`);
  }

  return (data as any[]).map(transformDatabaseEvent);
}

/**
 * Get upcoming events
 */
export async function getUpcomingEvents(
  userId: string,
  days: number = 7
): Promise<CalendarEvent[]> {
  const today = new Date().toISOString().split('T')[0];
  const futureDate = new Date();
  futureDate.setDate(futureDate.getDate() + days);
  const futureDateStr = futureDate.toISOString().split('T')[0];

  return getEvents(userId, today, futureDateStr);
}

// ============================================================================
// RECURRENCE OPERATIONS
// ============================================================================

/**
 * Expand recurring event to instances
 */
export async function expandRecurringEvent(
  event: CalendarEvent,
  startDate: string,
  endDate: string
): Promise<CalendarEvent[]> {
  if (event.recurrence === RecurrencePattern.NONE) {
    if (event.startDate >= startDate && event.startDate <= endDate) {
      return [event];
    }
    return [];
  }

  const instances: CalendarEvent[] = [];
  let currentDate = new Date(event.startDate);
  const endDateObj = new Date(endDate);
  const recurrenceEndDate = event.recurrenceEndDate ? new Date(event.recurrenceEndDate) : null;

  while (
    currentDate <= endDateObj &&
    (!recurrenceEndDate || currentDate <= recurrenceEndDate)
  ) {
    const instanceStartDate = currentDate.toISOString().split('T')[0];
    const instanceEndDate = new Date(currentDate);
    const daysDiff = new Date(event.endDate).getDay() - new Date(event.startDate).getDay();
    instanceEndDate.setDate(instanceEndDate.getDate() + daysDiff);

    if (instanceStartDate <= endDate) {
      instances.push({
        ...event,
        id: `${event.id}-${instanceStartDate}`,
        startDate: instanceStartDate,
        endDate: instanceEndDate.toISOString().split('T')[0],
      });
    }

    // Increment based on recurrence pattern
    switch (event.recurrence) {
      case RecurrencePattern.DAILY:
        currentDate.setDate(currentDate.getDate() + 1);
        break;
      case RecurrencePattern.WEEKLY:
        currentDate.setDate(currentDate.getDate() + 7);
        break;
      case RecurrencePattern.MONTHLY:
        currentDate.setMonth(currentDate.getMonth() + 1);
        break;
      case RecurrencePattern.YEARLY:
        currentDate.setFullYear(currentDate.getFullYear() + 1);
        break;
      case RecurrencePattern.CUSTOM:
        if (event.recurrenceCustomDays && event.recurrenceCustomDays.length > 0) {
          const currentDayOfWeek = currentDate.getDay();
          let nextDay = event.recurrenceCustomDays.find((d) => d > currentDayOfWeek);
          if (!nextDay) {
            nextDay = event.recurrenceCustomDays[0];
            currentDate.setDate(currentDate.getDate() + 7 - currentDayOfWeek + nextDay);
          } else {
            currentDate.setDate(currentDate.getDate() + (nextDay - currentDayOfWeek));
          }
        }
        break;
    }
  }

  return instances.filter((inst) => inst.startDate >= startDate && inst.startDate <= endDate);
}

/**
 * Get all recurrence instances
 */
export async function getRecurrenceInstances(
  eventId: string,
  startDate: string,
  endDate: string
): Promise<CalendarEvent[]> {
  const event = await getEventById(eventId);
  if (!event) {
    throw new Error('Event not found');
  }

  return expandRecurringEvent(event, startDate, endDate);
}

// ============================================================================
// SPECIALIZED CALENDAR OPERATIONS
// ============================================================================

/**
 * Get finance events
 */
export async function getFinanceEvents(
  userId: string,
  startDate: string,
  endDate: string
): Promise<CalendarEvent[]> {
  return getEvents(userId, startDate, endDate, { types: ['finance'] as any });
}

/**
 * Get university events
 */
export async function getUniversityEvents(
  userId: string,
  startDate: string,
  endDate: string
): Promise<CalendarEvent[]> {
  return getEvents(userId, startDate, endDate, { types: ['university'] as any });
}

/**
 * Get work events
 */
export async function getWorkEvents(
  userId: string,
  startDate: string,
  endDate: string
): Promise<CalendarEvent[]> {
  return getEvents(userId, startDate, endDate, { types: ['work', 'meeting'] as any });
}

/**
 * Get events by module type
 */
export async function getEventsByModuleType(
  userId: string,
  moduleType: string,
  startDate: string,
  endDate: string
): Promise<CalendarEvent[]> {
  const { data, error } = await supabase
    .from('events')
    .select('*')
    .eq('user_id', userId)
    .eq('linked_module_type', moduleType)
    .gte('start_date', startDate)
    .lte('end_date', endDate)
    .is('deleted_at', null)
    .order('start_date', { ascending: true });

  if (error) {
    throw new Error(`Error fetching events by module type: ${error.message}`);
  }

  return (data as any[]).map(transformDatabaseEvent);
}

/**
 * Get events from multiple module types
 */
export async function getMultiModuleEvents(
  userId: string,
  moduleTypes: string[],
  startDate: string,
  endDate: string
): Promise<CalendarEvent[]> {
  if (moduleTypes.length === 0) {
    return getEvents(userId, startDate, endDate);
  }

  const { data, error } = await supabase
    .from('events')
    .select('*')
    .eq('user_id', userId)
    .in('linked_module_type', moduleTypes)
    .gte('start_date', startDate)
    .lte('end_date', endDate)
    .is('deleted_at', null)
    .order('start_date', { ascending: true });

  if (error) {
    throw new Error(`Error fetching multi-module events: ${error.message}`);
  }

  return (data as any[]).map(transformDatabaseEvent);
}

/**
 * Find event conflicts
 */
export async function findEventConflicts(
  userId: string,
  eventId: string
): Promise<EventConflict[]> {
  const event = await getEventById(eventId);
  if (!event) {
    throw new Error('Event not found');
  }

  return validateNoConflicts(
    userId,
    event.startDate,
    event.endDate,
    event.startTime,
    event.endTime,
    eventId
  );
}

/**
 * Get event statistics by type
 */
export async function getEventStatsByType(
  userId: string,
  startDate: string,
  endDate: string
): Promise<Record<string, number>> {
  const events = await getEvents(userId, startDate, endDate);

  const stats: Record<string, number> = {
    total: events.length,
    task: 0,
    habit: 0,
    finance: 0,
    university: 0,
    work: 0,
    personal: 0,
    other: 0,
  };

  for (const event of events) {
    if (event.linkedModuleType) {
      stats[event.linkedModuleType] = (stats[event.linkedModuleType] || 0) + 1;
    } else {
      stats[event.type] = (stats[event.type] || 0) + 1;
    }
  }

  return stats;
}

// ============================================================================
// TIME BLOCKS OPERATIONS
// ============================================================================

/**
 * Get all time blocks for a user
 */
export async function getTimeBlocks(userId: string): Promise<TimeBlock[]> {
  const { data, error } = await supabase
    .from('time_blocks')
    .select('*')
    .eq('user_id', userId)
    .order('start_time', { ascending: true });

  if (error) {
    throw new Error(`Error fetching time blocks: ${error.message}`);
  }

  return transformDatabaseTimeBlocks(data);
}

/**
 * Create a time block
 */
export async function createTimeBlock(
  userId: string,
  block: Omit<TimeBlock, 'id' | 'createdAt' | 'updatedAt'>
): Promise<TimeBlock> {
  const blockData = {
    user_id: userId,
    name: block.name,
    color: block.color,
    icon: block.icon,
    start_time: block.startTime,
    end_time: block.endTime,
    days_of_week: block.daysOfWeek,
    description: block.description,
    is_active: block.isActive,
  };

  const { data, error } = await supabase
    .from('time_blocks')
    .insert([blockData])
    .select()
    .single();

  if (error) {
    throw new Error(`Error creating time block: ${error.message}`);
  }

  return transformDatabaseTimeBlock(data);
}

/**
 * Update a time block
 */
export async function updateTimeBlock(
  blockId: string,
  updates: Partial<Omit<TimeBlock, 'id' | 'createdAt' | 'updatedAt' | 'userId'>>
): Promise<TimeBlock> {
  const updateData = {
    ...(updates.name && { name: updates.name }),
    ...(updates.color && { color: updates.color }),
    ...(updates.icon && { icon: updates.icon }),
    ...(updates.startTime && { start_time: updates.startTime }),
    ...(updates.endTime && { end_time: updates.endTime }),
    ...(updates.daysOfWeek && { days_of_week: updates.daysOfWeek }),
    ...(updates.description !== undefined && { description: updates.description }),
    ...(updates.isActive !== undefined && { is_active: updates.isActive }),
    updated_at: new Date().toISOString(),
  };

  const { data, error } = await supabase
    .from('time_blocks')
    .update(updateData)
    .eq('id', blockId)
    .select()
    .single();

  if (error) {
    throw new Error(`Error updating time block: ${error.message}`);
  }

  return transformDatabaseTimeBlock(data);
}

/**
 * Delete a time block
 */
export async function deleteTimeBlock(blockId: string): Promise<void> {
  const { error } = await supabase
    .from('time_blocks')
    .delete()
    .eq('id', blockId);

  if (error) {
    throw new Error(`Error deleting time block: ${error.message}`);
  }
}

// ============================================================================
// CALENDAR SETTINGS OPERATIONS
// ============================================================================

/**
 * Get calendar settings for a user
 */
export async function getCalendarSettings(userId: string): Promise<CalendarSettings> {
  const { data, error } = await supabase
    .from('calendar_settings')
    .select('*')
    .eq('user_id', userId)
    .single();

  if (error) {
    if (error.code === 'PGRST116') {
      // Create default settings
      return createCalendarSettings(userId);
    }
    throw new Error(`Error fetching settings: ${error.message}`);
  }

  return transformDatabaseCalendarSettings(data);
}

/**
 * Create calendar settings
 */
export async function createCalendarSettings(userId: string): Promise<CalendarSettings> {
  const settingsData = {
    user_id: userId,
    week_start_day: DEFAULT_CALENDAR_SETTINGS.weekStartDay,
    default_event_duration: DEFAULT_CALENDAR_SETTINGS.defaultEventDuration,
    default_reminder: DEFAULT_CALENDAR_SETTINGS.defaultReminder,
    work_hours_start: DEFAULT_CALENDAR_SETTINGS.workHoursStart,
    work_hours_end: DEFAULT_CALENDAR_SETTINGS.workHoursEnd,
    timezone: DEFAULT_CALENDAR_SETTINGS.timezone,
    time_format: DEFAULT_CALENDAR_SETTINGS.timeFormat,
  };

  const { data, error } = await supabase
    .from('calendar_settings')
    .insert([settingsData])
    .select()
    .single();

  if (error) {
    throw new Error(`Error creating settings: ${error.message}`);
  }

  return transformDatabaseCalendarSettings(data);
}

/**
 * Update calendar settings
 */
export async function updateCalendarSettings(
  userId: string,
  updates: Partial<Omit<CalendarSettings, 'userId' | 'createdAt' | 'updatedAt'>>
): Promise<CalendarSettings> {
  const updateData = {
    ...(updates.weekStartDay !== undefined && { week_start_day: updates.weekStartDay }),
    ...(updates.defaultEventDuration && { default_event_duration: updates.defaultEventDuration }),
    ...(updates.defaultReminder && { default_reminder: updates.defaultReminder }),
    ...(updates.workHoursStart && { work_hours_start: updates.workHoursStart }),
    ...(updates.workHoursEnd && { work_hours_end: updates.workHoursEnd }),
    ...(updates.timezone && { timezone: updates.timezone }),
    ...(updates.theme && { theme: updates.theme }),
    ...(updates.timeFormat && { time_format: updates.timeFormat }),
    ...(updates.dateFormat && { date_format: updates.dateFormat }),
    updated_at: new Date().toISOString(),
  };

  const { data, error } = await supabase
    .from('calendar_settings')
    .update(updateData)
    .eq('user_id', userId)
    .select()
    .single();

  if (error) {
    throw new Error(`Error updating settings: ${error.message}`);
  }

  return transformDatabaseCalendarSettings(data);
}

// ============================================================================
// VALIDATION OPERATIONS
// ============================================================================

/**
 * Validate no time conflicts
 */
export async function validateNoConflicts(
  userId: string,
  startDate: string,
  endDate: string,
  startTime?: string,
  endTime?: string,
  excludeEventId?: string
): Promise<EventConflict[]> {
  const events = await getEvents(userId, startDate, endDate);
  const conflicts: EventConflict[] = [];

  for (const event of events) {
    if (excludeEventId && event.id === excludeEventId) {
      continue;
    }

    // Check date overlap
    if (!(endDate < event.startDate || startDate > event.endDate)) {
      // Check time overlap if both events have times
      if (startTime && endTime && event.startTime && event.endTime && !event.isAllDay) {
        const newStart = `${startDate}T${startTime}`;
        const newEnd = `${endDate}T${endTime}`;
        const existingStart = `${event.startDate}T${event.startTime}`;
        const existingEnd = `${event.endDate}T${event.endTime}`;

        if (!(newEnd <= existingStart || newStart >= existingEnd)) {
          conflicts.push({
            eventId: event.id,
            conflictingEventId: excludeEventId || '',
            startTime: event.startTime,
            endTime: event.endTime,
            conflictType: 'overlap',
          });
        }
      } else {
        // All day events conflict
        conflicts.push({
          eventId: event.id,
          conflictingEventId: excludeEventId || '',
          startTime: event.startTime || 'all-day',
          endTime: event.endTime || 'all-day',
          conflictType: 'overlap',
        });
      }
    }
  }

  if (conflicts.length > 0) {
    console.warn('Time conflicts detected:', conflicts);
  }

  return conflicts;
}

// ============================================================================
// HELPER FUNCTIONS
// ============================================================================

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

function transformDatabaseTimeBlock(data: any): TimeBlock {
  return {
    id: data.id,
    userId: data.user_id,
    name: data.name,
    color: data.color,
    icon: data.icon,
    startTime: data.start_time,
    endTime: data.end_time,
    daysOfWeek: data.days_of_week || [],
    description: data.description,
    isActive: data.is_active,
    createdAt: data.created_at,
    updatedAt: data.updated_at,
  };
}

function transformDatabaseTimeBlocks(data: any[]): TimeBlock[] {
  return data.map(transformDatabaseTimeBlock);
}

function transformDatabaseCalendarSettings(data: any): CalendarSettings {
  return {
    userId: data.user_id,
    weekStartDay: data.week_start_day as 0 | 1,
    defaultEventDuration: data.default_event_duration,
    defaultReminder: data.default_reminder,
    workHoursStart: data.work_hours_start,
    workHoursEnd: data.work_hours_end,
    timezone: data.timezone,
    theme: data.theme || 'dark',
    timeFormat: data.time_format as '12h' | '24h',
    dateFormat: data.date_format,
    createdAt: data.created_at,
    updatedAt: data.updated_at,
  };
}
