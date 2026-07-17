/**
 * @file page.tsx
 * @description Main calendar page with all views
 */

'use client';

import React, { useEffect, useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '@/hooks/useAuth';
import { useCalendarSupabase } from '@/hooks/calendar/useCalendarSupabase';
import { ModulePage } from '@/components/ModulePage';
import {
  CalendarHeader,
  CalendarGrid,
  AgendaView,
  TimelineView,
  YearView,
  EventModal,
  CalendarSettings,
  ModuleFilterBar,
  IntegrationSettings,
  LinkedEventDetails,
  ConflictWarning,
  CalendarKPICards,
  CalendarRightPanel,
} from '@/components/calendar';
import { CalendarEvent, CalendarEventInput, ViewMode, LinkedModuleType } from '@/types';
import { Plus, Settings, RefreshCw, Calendar } from 'lucide-react';
import { Button, Card } from '@/components/ui';
import * as calendarService from '@/services/calendar/calendarService';

export default function CalendarPage() {
  const { user } = useAuth();
  const calendar = useCalendarSupabase(user?.id || null);

  const [isEventModalOpen, setIsEventModalOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | undefined>();
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isIntegrationOpen, setIsIntegrationOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [eventConflicts, setEventConflicts] = useState<any[]>([]);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Auto-sync all modules on page load and when date changes
  useEffect(() => {
    if (user?.id && calendar.selectedDate) {
      const startOfMonth = new Date(
        calendar.selectedDate.getFullYear(),
        calendar.selectedDate.getMonth(),
        1
      );
      const endOfMonth = new Date(
        calendar.selectedDate.getFullYear(),
        calendar.selectedDate.getMonth() + 1,
        0
      );

      calendar.syncAllModules(startOfMonth, endOfMonth);
    }
  }, [user?.id, calendar.selectedDate]);

  // Calculate event counts by module
  const eventCountsByModule = useMemo(() => {
    return {
      tasks: calendar.getEventsByModule('task').length,
      habits: calendar.getEventsByModule('habit').length,
      finance: calendar.getEventsByModule('finance').length,
      university: calendar.getEventsByModule('university').length,
      crm: calendar.getEventsByModule('crm').length,
      objectives: calendar.getEventsByModule('objective').length,
    } as any;
  }, [calendar]);

  const handleCreateEvent = async (eventData: CalendarEventInput) => {
    await calendar.addEvent(eventData);
    setIsEventModalOpen(false);
    setSelectedEvent(undefined);
  };

  const handleUpdateEvent = async (eventData: CalendarEventInput) => {
    if (selectedEvent) {
      await calendar.updateEvent(selectedEvent.id, eventData);
      setIsEventModalOpen(false);
      setSelectedEvent(undefined);
    }
  };

  const handleOpenEventModal = (event?: CalendarEvent) => {
    if (event) {
      setSelectedEvent(event);
    } else {
      setSelectedEvent(undefined);
    }
    setIsEventModalOpen(true);
  };

  const handleSelectDate = (date: Date) => {
    calendar.setSelectedDate(date);
  };

  const handleSelectEvent = async (event: CalendarEvent) => {
    try {
      // Check for conflicts
      const conflicts = await calendarService.findEventConflicts(user?.id || '', event.id);
      setEventConflicts(conflicts);
    } catch (error) {
      console.error('Error checking conflicts:', error);
    }
    handleOpenEventModal(event);
  };

  const handleGoToModule = (moduleId: string, moduleType: string) => {
    // Navigate to the module based on type
    const modulePaths: Record<string, string> = {
      task: '/dashboard/tasks',
      habit: '/dashboard/habits',
      finance: '/dashboard/finances',
      university: '/dashboard/university',
      crm: '/dashboard/crm',
      objective: '/dashboard/objectives',
    };

    const path = modulePaths[moduleType];
    if (path) {
      window.location.href = `${path}?view=${moduleId}`;
    }
  };

  if (!isMounted || !user) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <p className="text-muted-foreground">Cargando calendario...</p>
        </div>
      </div>
    );
  }

  return (
    <ModulePage
      title="Calendario"
      description="Sincroniza todos tus eventos en un solo lugar"
      icon={<Calendar size={40} className="text-purple-600 dark:text-purple-400" />}
      actions={
        <div className="flex gap-2">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => calendar.syncAllModules(new Date(calendar.selectedDate.getFullYear(), calendar.selectedDate.getMonth(), 1), new Date(calendar.selectedDate.getFullYear(), calendar.selectedDate.getMonth() + 1, 0))}
            className="flex items-center gap-2 px-4 py-2 bg-slate-700/30 hover:bg-slate-700/50 border border-border/40 text-foreground rounded-lg transition-colors text-sm"
          >
            <RefreshCw className="w-4 h-4" />
            Sincronizar
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsSettingsOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-slate-700/30 hover:bg-slate-700/50 border border-border/40 text-foreground rounded-lg transition-colors text-sm"
          >
            <Settings className="w-4 h-4" />
            Configuración
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleOpenEventModal()}
            className="flex items-center gap-2 px-4 py-2 bg-purple-500/30 hover:bg-purple-500/40 border border-purple-500/40 text-purple-300 rounded-lg transition-colors text-sm"
          >
            <Plus className="w-4 h-4" />
            Evento
          </motion.button>
        </div>
      }
    >
      <div className="flex flex-col h-full">
      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto flex flex-col">
        {/* Header V2 */}
        <div className="flex-shrink-0">
          <CalendarHeader
            selectedDate={calendar.selectedDate}
            viewMode={calendar.viewMode}
            onDateChange={handleSelectDate}
            onViewChange={calendar.setViewMode}
            onSearch={calendar.searchEvents}
            onNewEvent={() => handleOpenEventModal()}
            isLoading={calendar.isLoading}
          />
        </div>

        {/* KPI Cards */}
        <div className="flex-shrink-0">
          <CalendarKPICards
            eventsTodayCount={calendar.filteredEvents.filter(e => {
              const eDate = new Date(e.start_time);
              const today = new Date();
              return eDate.toDateString() === today.toDateString();
            }).length}
            tasksScheduledCount={calendar.filteredEvents.filter(e => {
              const eDate = new Date(e.start_time);
              const today = new Date();
              return e.type === 'task' && eDate.toDateString() === today.toDateString();
            }).length}
            habitsPendingCount={calendar.filteredEvents.filter(e => {
              const eDate = new Date(e.start_time);
              const today = new Date();
              return e.type === 'habit' && eDate.toDateString() === today.toDateString();
            }).length}
            hoursOccupied={5}
            timeFree={3}
            importantEventsCount={calendar.filteredEvents.filter(e => {
              const eDate = new Date(e.start_time);
              const today = new Date();
              return (e.priority === 'HIGH' || e.priority === 'URGENT') && eDate.toDateString() === today.toDateString();
            }).length}
          />
        </div>

        {/* Module Filter Bar - Compact */}
        <div className="border-b border-border/50 bg-background/50 px-8 py-3 flex-shrink-0">
          <ModuleFilterBar
            moduleIntegrations={calendar.moduleIntegrations}
            eventCounts={eventCountsByModule}
            onToggle={calendar.toggleModuleIntegration}
            isLoading={calendar.isSyncing}
          />
        </div>

        {/* Calendar Area - Flex row */}
        <div className="flex flex-row gap-4 flex-1 px-4">

          {/* Calendar Views - Takes most space */}
          <div className="flex-1 overflow-auto rounded-lg">
            {/* Calendar Views */}
            {calendar.viewMode === 'month' && (
              <CalendarGrid
                events={calendar.filteredEvents.filter((e) => {
                  const eDate = new Date(e.start_time);
                  return (
                    eDate.getFullYear() === calendar.selectedDate.getFullYear() &&
                    eDate.getMonth() === calendar.selectedDate.getMonth()
                  );
                })}
                selectedDate={calendar.selectedDate}
                onSelectDate={handleSelectDate}
                onSelectEvent={handleSelectEvent}
              />
            )}

            {calendar.viewMode === 'week' && (
              <CalendarGrid
                events={calendar.filteredEvents.filter((e) => {
                  const weekStart = new Date(calendar.selectedDate);
                  weekStart.setDate(
                    weekStart.getDate() -
                      weekStart.getDay() +
                      (calendar.settings?.weekStartDay || 0)
                  );
                  const weekEnd = new Date(weekStart);
                  weekEnd.setDate(weekEnd.getDate() + 6);
                  const eDate = new Date(e.start_time);
                  return eDate >= weekStart && eDate <= weekEnd;
                })}
                selectedDate={calendar.selectedDate}
                viewMode="week"
                onSelectDate={handleSelectDate}
                onSelectEvent={handleSelectEvent}
              />
            )}

            {calendar.viewMode === 'day' && (
              <CalendarGrid
                events={calendar.filteredEvents.filter((e) => {
                  const dayStr = calendar.selectedDate.toISOString().split('T')[0];
                  return e.start_time === dayStr;
                })}
                selectedDate={calendar.selectedDate}
                viewMode="day"
                onSelectDate={handleSelectDate}
                onSelectEvent={handleSelectEvent}
              />
            )}

            {calendar.viewMode === 'agenda' && (
              <AgendaView
                events={calendar.filteredEvents}
                selectedDate={calendar.selectedDate}
                onSelectEvent={handleSelectEvent}
              />
            )}

            {calendar.viewMode === 'timeline' && (
              <TimelineView
                events={calendar.filteredEvents.filter((e) => {
                  const today = new Date();
                  today.setHours(0, 0, 0, 0);
                  return new Date(e.start_time) >= today;
                })}
                selectedDate={calendar.selectedDate}
                onSelectEvent={handleSelectEvent}
              />
            )}

            {calendar.viewMode === 'year' && (
              <YearView
                events={calendar.filteredEvents}
                selectedDate={calendar.selectedDate}
                onSelectDate={handleSelectDate}
                onSelectEvent={handleSelectEvent}
              />
            )}

            {calendar.isLoading && (
              <div className="flex items-center justify-center h-40">
                <div className="text-center">
                  <p className="text-muted-foreground">Cargando eventos...</p>
                </div>
              </div>
            )}
          </div>

          {/* Right Panel - Compact sidebar (hidden on mobile) */}
          <div className="hidden lg:block w-80 flex-shrink-0 overflow-y-auto">
            <CalendarRightPanel
                todayEvents={calendar.filteredEvents.filter(e => {
                  const eDate = new Date(e.start_time);
                  const today = new Date();
                  return eDate.toDateString() === today.toDateString();
                })}
                selectedDate={calendar.selectedDate}
                upcomingEventCount={calendar.filteredEvents.length}
                freeTimeHours={3}
              />
          </div>
        </div>
      </div>

      {/* Event Modal */}
      <EventModal
        isOpen={isEventModalOpen}
        event={selectedEvent}
        selectedDate={calendar.selectedDate}
        onClose={() => {
          setIsEventModalOpen(false);
          setSelectedEvent(undefined);
        }}
        onSave={selectedEvent ? handleUpdateEvent : handleCreateEvent}
        isLoading={calendar.isLoading}
      />
      </div>
    </ModulePage>
  );
}
