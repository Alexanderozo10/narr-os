/**
 * @file useCalendarSupabase.ts
 * @description Custom hook for managing calendar state and operations with Supabase
 */

import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  CalendarEvent,
  CalendarEventInput,
  CalendarSettings,
  CalendarState,
  EventFilter,
  EventType,
  TimeBlock,
  ViewMode,
  DEFAULT_CALENDAR_SETTINGS,
  ModuleIntegrationSettings,
  LinkedModuleType,
} from '@/types';
import * as calendarService from '@/services/calendar/calendarService';
import * as calendarIntegrationService from '@/services/calendar/calendarIntegrationService';

interface UseCalendarSupabaseReturn extends CalendarState {
  // CRUD methods
  addEvent: (event: CalendarEventInput) => Promise<CalendarEvent>;
  updateEvent: (id: string, updates: Partial<CalendarEventInput>) => Promise<CalendarEvent>;
  deleteEvent: (id: string) => Promise<void>;
  getEvents: (startDate: Date, endDate: Date) => Promise<void>;
  duplicateEvent: (id: string) => Promise<CalendarEvent>;

  // Search methods
  searchEvents: (query: string) => Promise<void>;
  filterByType: (type: EventType) => CalendarEvent[];
  filterByCategory: (category: string) => CalendarEvent[];

  // Time blocks methods
  addTimeBlock: (block: Omit<TimeBlock, 'id' | 'createdAt' | 'updatedAt'>) => Promise<TimeBlock>;
  updateTimeBlock: (id: string, updates: Partial<Omit<TimeBlock, 'id' | 'createdAt' | 'updatedAt' | 'userId'>>) => Promise<TimeBlock>;
  deleteTimeBlock: (id: string) => Promise<void>;

  // Settings methods
  getSettings: () => Promise<void>;
  updateSettings: (updates: Partial<Omit<CalendarSettings, 'userId' | 'createdAt' | 'updatedAt'>>) => Promise<void>;

  // Integration methods
  syncAllModules: (startDate: Date, endDate: Date) => Promise<void>;
  getEventsByModule: (moduleType: LinkedModuleType) => CalendarEvent[];
  getEventStatsByType: (startDate: Date, endDate: Date) => Promise<Record<string, number>>;
  toggleModuleIntegration: (moduleType: LinkedModuleType, enabled: boolean) => Promise<void>;
  cleanupOrphanedEvents: () => Promise<number>;

  // State modifiers
  setSelectedDate: (date: Date) => void;
  setViewMode: (mode: ViewMode) => void;
  setFilters: (filters: EventFilter) => void;

  // Integration state
  moduleIntegrations: Record<LinkedModuleType, boolean>;
  eventsByModule: Record<LinkedModuleType, CalendarEvent[]>;
  eventStats: Record<string, number>;
  isSyncing: boolean;

  // Computed properties
  eventsThisMonth: CalendarEvent[];
  eventsThisWeek: CalendarEvent[];
  eventsThisDay: CalendarEvent[];
  upcomingEvents: CalendarEvent[];
  filteredEvents: CalendarEvent[];
}

export function useCalendarSupabase(userId: string | null): UseCalendarSupabaseReturn {
  // State
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [timeBlocks, setTimeBlocks] = useState<TimeBlock[]>([]);
  const [settings, setSettings] = useState<CalendarSettings | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [viewMode, setViewMode] = useState<ViewMode>('month');
  const [filters, setFilters] = useState<EventFilter>({});
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Integration state
  const [isSyncing, setIsSyncing] = useState(false);
  const [eventStats, setEventStats] = useState<Record<string, number>>({});
  const [moduleIntegrations, setModuleIntegrations] = useState<Record<LinkedModuleType, boolean>>({
    tasks: true,
    habits: true,
    finance: true,
    university: true,
    crm: true,
    objectives: true,
  });

  // ============================================================================
  // CRUD OPERATIONS
  // ============================================================================

  const addEvent = useCallback(
    async (event: CalendarEventInput): Promise<CalendarEvent> => {
      if (!userId) throw new Error('User ID is required');

      try {
        setIsLoading(true);
        const newEvent = await calendarService.createEvent(userId, event);
        setEvents((prev) => [...prev, newEvent]);
        setError(null);
        return newEvent;
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to create event';
        setError(message);
        throw err;
      } finally {
        setIsLoading(false);
      }
    },
    [userId]
  );

  const updateEventFn = useCallback(
    async (id: string, updates: Partial<CalendarEventInput>): Promise<CalendarEvent> => {
      if (!userId) throw new Error('User ID is required');

      try {
        setIsLoading(true);
        const updated = await calendarService.updateEvent(id, updates);
        setEvents((prev) => prev.map((e) => (e.id === id ? updated : e)));
        setError(null);
        return updated;
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to update event';
        setError(message);
        throw err;
      } finally {
        setIsLoading(false);
      }
    },
    [userId]
  );

  const deleteEventFn = useCallback(
    async (id: string): Promise<void> => {
      if (!userId) throw new Error('User ID is required');

      try {
        setIsLoading(true);
        await calendarService.deleteEvent(id);
        setEvents((prev) => prev.filter((e) => e.id !== id));
        setError(null);
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to delete event';
        setError(message);
        throw err;
      } finally {
        setIsLoading(false);
      }
    },
    [userId]
  );

  const duplicateEventFn = useCallback(
    async (id: string): Promise<CalendarEvent> => {
      if (!userId) throw new Error('User ID is required');

      try {
        setIsLoading(true);
        const duplicated = await calendarService.duplicateEvent(id);
        setEvents((prev) => [...prev, duplicated]);
        setError(null);
        return duplicated;
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to duplicate event';
        setError(message);
        throw err;
      } finally {
        setIsLoading(false);
      }
    },
    [userId]
  );

  // ============================================================================
  // FETCH OPERATIONS
  // ============================================================================

  const getEventsFn = useCallback(
    async (startDate: Date, endDate: Date): Promise<void> => {
      if (!userId) return;

      try {
        setIsLoading(true);
        const startStr = startDate.toISOString().split('T')[0];
        const endStr = endDate.toISOString().split('T')[0];
        const fetchedEvents = await calendarService.getEvents(userId, startStr, endStr, filters);
        setEvents(fetchedEvents);
        setError(null);
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to fetch events';
        setError(message);
      } finally {
        setIsLoading(false);
      }
    },
    [userId, filters]
  );

  // ============================================================================
  // SEARCH OPERATIONS
  // ============================================================================

  const searchEventsFn = useCallback(
    async (query: string): Promise<void> => {
      if (!userId) return;

      try {
        setIsLoading(true);
        const results = await calendarService.searchEvents(userId, query);
        setEvents(results);
        setError(null);
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Search failed';
        setError(message);
      } finally {
        setIsLoading(false);
      }
    },
    [userId]
  );

  const filterByType = useCallback(
    (type: EventType): CalendarEvent[] => {
      return events.filter((e) => e.type === type);
    },
    [events]
  );

  const filterByCategory = useCallback(
    (category: string): CalendarEvent[] => {
      return events.filter((e) => e.category === category);
    },
    [events]
  );

  // ============================================================================
  // TIME BLOCKS OPERATIONS
  // ============================================================================

  const addTimeBlock = useCallback(
    async (block: Omit<TimeBlock, 'id' | 'createdAt' | 'updatedAt'>): Promise<TimeBlock> => {
      if (!userId) throw new Error('User ID is required');

      try {
        setIsLoading(true);
        const newBlock = await calendarService.createTimeBlock(userId, block);
        setTimeBlocks((prev) => [...prev, newBlock]);
        setError(null);
        return newBlock;
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to create time block';
        setError(message);
        throw err;
      } finally {
        setIsLoading(false);
      }
    },
    [userId]
  );

  const updateTimeBlockFn = useCallback(
    async (
      id: string,
      updates: Partial<Omit<TimeBlock, 'id' | 'createdAt' | 'updatedAt' | 'userId'>>
    ): Promise<TimeBlock> => {
      if (!userId) throw new Error('User ID is required');

      try {
        setIsLoading(true);
        const updated = await calendarService.updateTimeBlock(id, updates);
        setTimeBlocks((prev) => prev.map((b) => (b.id === id ? updated : b)));
        setError(null);
        return updated;
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to update time block';
        setError(message);
        throw err;
      } finally {
        setIsLoading(false);
      }
    },
    [userId]
  );

  const deleteTimeBlockFn = useCallback(
    async (id: string): Promise<void> => {
      if (!userId) throw new Error('User ID is required');

      try {
        setIsLoading(true);
        await calendarService.deleteTimeBlock(id);
        setTimeBlocks((prev) => prev.filter((b) => b.id !== id));
        setError(null);
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to delete time block';
        setError(message);
        throw err;
      } finally {
        setIsLoading(false);
      }
    },
    [userId]
  );

  // ============================================================================
  // SETTINGS OPERATIONS
  // ============================================================================

  const getSettingsFn = useCallback(async (): Promise<void> => {
    if (!userId) return;

    try {
      setIsLoading(true);
      const fetchedSettings = await calendarService.getCalendarSettings(userId);
      setSettings(fetchedSettings);
      setError(null);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to fetch settings';
      setError(message);
    } finally {
      setIsLoading(false);
    }
  }, [userId]);

  const updateSettingsFn = useCallback(
    async (
      updates: Partial<Omit<CalendarSettings, 'userId' | 'createdAt' | 'updatedAt'>>
    ): Promise<void> => {
      if (!userId) throw new Error('User ID is required');

      try {
        setIsLoading(true);
        const updated = await calendarService.updateCalendarSettings(userId, updates);
        setSettings(updated);
        setError(null);
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to update settings';
        setError(message);
        throw err;
      } finally {
        setIsLoading(false);
      }
    },
    [userId]
  );

  // ============================================================================
  // INTEGRATION METHODS
  // ============================================================================

  const syncAllModules = useCallback(
    async (startDate: Date, endDate: Date): Promise<void> => {
      if (!userId) return;

      try {
        setIsSyncing(true);
        await calendarIntegrationService.syncAllModulesToCalendar(userId, startDate, endDate);
        // Reload events
        await getEventsFn(startDate, endDate);
        setError(null);
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to sync modules';
        setError(message);
      } finally {
        setIsSyncing(false);
      }
    },
    [userId]
  );

  const getEventsByModule = useCallback(
    (moduleType: LinkedModuleType): CalendarEvent[] => {
      return events.filter((e) => e.linkedModuleType === moduleType);
    },
    [events]
  );

  const getEventStatsFn = useCallback(
    async (startDate: Date, endDate: Date): Promise<Record<string, number>> => {
      if (!userId) return {};

      try {
        const startStr = startDate.toISOString().split('T')[0];
        const endStr = endDate.toISOString().split('T')[0];
        const stats = await calendarService.getEventStatsByType(userId, startStr, endStr);
        setEventStats(stats);
        return stats;
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to fetch stats';
        setError(message);
        return {};
      }
    },
    [userId]
  );

  const toggleModuleIntegration = useCallback(
    async (moduleType: LinkedModuleType, enabled: boolean): Promise<void> => {
      try {
        setModuleIntegrations((prev) => ({
          ...prev,
          [moduleType]: enabled,
        }));
        // Save preference to localStorage or database
        localStorage.setItem(
          `calendar_module_${moduleType}`,
          JSON.stringify(enabled)
        );
        setError(null);
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to toggle integration';
        setError(message);
        throw err;
      }
    },
    []
  );

  const cleanupOrphanedEventsFn = useCallback(
    async (): Promise<number> => {
      if (!userId) return 0;

      try {
        setIsLoading(true);
        const deleted = await calendarIntegrationService.cleanupOrphanedEvents(userId);
        // Reload events
        const monthStart = new Date(
          selectedDate.getFullYear(),
          selectedDate.getMonth(),
          1
        );
        const monthEnd = new Date(
          selectedDate.getFullYear(),
          selectedDate.getMonth() + 1,
          0
        );
        await getEventsFn(monthStart, monthEnd);
        setError(null);
        return deleted;
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to cleanup events';
        setError(message);
        throw err;
      } finally {
        setIsLoading(false);
      }
    },
    [userId, selectedDate]
  );

  // ============================================================================
  // COMPUTED PROPERTIES
  // ============================================================================

  const eventsThisMonth = useMemo(() => {
    const year = selectedDate.getFullYear();
    const month = selectedDate.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);

    return events.filter(
      (e) =>
        new Date(e.startDate) >= firstDay &&
        new Date(e.startDate) <= lastDay
    );
  }, [events, selectedDate]);

  const eventsThisWeek = useMemo(() => {
    const weekStart = new Date(selectedDate);
    weekStart.setDate(
      weekStart.getDate() -
        weekStart.getDay() +
        (settings?.weekStartDay || 0)
    );
    const weekEnd = new Date(weekStart);
    weekEnd.setDate(weekEnd.getDate() + 6);

    return events.filter(
      (e) =>
        new Date(e.startDate) >= weekStart &&
        new Date(e.startDate) <= weekEnd
    );
  }, [events, selectedDate, settings?.weekStartDay]);

  const eventsThisDay = useMemo(() => {
    const dayStr = selectedDate.toISOString().split('T')[0];
    return events.filter((e) => e.startDate === dayStr);
  }, [events, selectedDate]);

  const upcomingEvents = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return events
      .filter((e) => new Date(e.startDate) >= today)
      .sort((a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime())
      .slice(0, 10);
  }, [events]);

  const filteredEvents = useMemo(() => {
    return events.filter((e) => {
      if (!e.linkedModuleType) return true;
      return moduleIntegrations[e.linkedModuleType] !== false;
    });
  }, [events, moduleIntegrations]);

  const eventsByModule = useMemo(() => {
    return {
      tasks: getEventsByModule('task'),
      habits: getEventsByModule('habit'),
      finance: getEventsByModule('finance'),
      university: getEventsByModule('university'),
      crm: getEventsByModule('crm'),
      objectives: getEventsByModule('objective'),
    } as any;
  }, [events]);

  // ============================================================================
  // EFFECTS
  // ============================================================================

  useEffect(() => {
    if (userId) {
      getSettingsFn();
      // Load module integration settings
      const modules: LinkedModuleType[] = ['tasks', 'habits', 'finance', 'university', 'crm', 'objectives'];
      const integrations: Record<LinkedModuleType, boolean> = { ...moduleIntegrations };

      modules.forEach((module) => {
        const saved = localStorage.getItem(`calendar_module_${module}`);
        if (saved !== null) {
          integrations[module] = JSON.parse(saved);
        }
      });

      setModuleIntegrations(integrations);
    }
  }, [userId, getSettingsFn]);

  useEffect(() => {
    if (userId && viewMode === 'month') {
      const monthStart = new Date(
        selectedDate.getFullYear(),
        selectedDate.getMonth(),
        1
      );
      const monthEnd = new Date(
        selectedDate.getFullYear(),
        selectedDate.getMonth() + 1,
        0
      );
      getEventsFn(monthStart, monthEnd);
    }
  }, [userId, selectedDate, viewMode, getEventsFn]);

  useEffect(() => {
    if (userId && viewMode === 'week') {
      const weekStart = new Date(selectedDate);
      weekStart.setDate(selectedDate.getDate() - selectedDate.getDay());
      const weekEnd = new Date(weekStart);
      weekEnd.setDate(weekEnd.getDate() + 6);
      getEventsFn(weekStart, weekEnd);
    }
  }, [userId, selectedDate, viewMode, getEventsFn]);

  return {
    // State
    events,
    timeBlocks,
    settings: settings || {
      userId: userId || '',
      ...DEFAULT_CALENDAR_SETTINGS,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    selectedDate,
    viewMode,
    filters,
    isLoading,
    error,

    // CRUD methods
    addEvent,
    updateEvent: updateEventFn,
    deleteEvent: deleteEventFn,
    getEvents: getEventsFn,
    duplicateEvent: duplicateEventFn,

    // Search methods
    searchEvents: searchEventsFn,
    filterByType,
    filterByCategory,

    // Time blocks methods
    addTimeBlock,
    updateTimeBlock: updateTimeBlockFn,
    deleteTimeBlock: deleteTimeBlockFn,

    // Settings methods
    getSettings: getSettingsFn,
    updateSettings: updateSettingsFn,

    // Integration methods
    syncAllModules,
    getEventsByModule,
    getEventStatsByType: getEventStatsFn,
    toggleModuleIntegration,
    cleanupOrphanedEvents: cleanupOrphanedEventsFn,

    // State modifiers
    setSelectedDate,
    setViewMode,
    setFilters,

    // Integration state
    moduleIntegrations,
    eventsByModule,
    eventStats,
    isSyncing,

    // Computed properties
    eventsThisMonth,
    eventsThisWeek,
    eventsThisDay,
    upcomingEvents,
    filteredEvents,
  };
}
