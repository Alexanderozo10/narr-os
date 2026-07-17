/**
 * @file calendarDataService.ts
 * @description Obtiene datos de Calendario para el Dashboard
 */

import { supabase } from '@/lib/supabase-client';
import { CalendarSummary, CalendarEvent } from '@/types/dashboard/dashboard.types';

/**
 * Obtiene el resumen de calendario del usuario
 *
 * @param userId - ID del usuario
 * @returns Resumen de calendario
 */
export async function getCalendarSummary(userId: string): Promise<CalendarSummary> {
  try {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    // Próximo evento (a partir de ahora)
    const { data: nextEvent, error: nextError } = await supabase
      .from('calendar_events')
      .select('id, title, start_time, end_time, module')
      .eq('user_id', userId)
      .gte('start_time', now.toISOString())
      .order('start_time', { ascending: true })
      .limit(1)
      .is('deleted_at', null);

    // Eventos de hoy
    const { data: todayEvents, error: todayError } = await supabase
      .from('calendar_events')
      .select('id, title, start_time, end_time, module')
      .eq('user_id', userId)
      .gte('start_time', today.toISOString())
      .lt('start_time', new Date(today.getTime() + 86400000).toISOString())
      .is('deleted_at', null);

    // Calcular horas ocupadas hoy
    let hoursOccupied = 0;
    if (todayEvents && todayEvents.length > 0) {
      todayEvents.forEach((event) => {
        const start = new Date(event.start_time);
        const end = new Date(event.end_time);
        const durationHours = (end.getTime() - start.getTime()) / (1000 * 60 * 60);
        hoursOccupied += durationHours;
      });
    }

    // Tiempo libre = 24 - horasOcupadas (máximo)
    const timeFree = Math.max(24 - hoursOccupied, 0);

    // Próxima reunión (filtrar por módulo)
    const { data: nextMeeting } = await supabase
      .from('calendar_events')
      .select('id, title, start_time, end_time, module')
      .eq('user_id', userId)
      .eq('module', 'crm')
      .gte('start_time', now.toISOString())
      .order('start_time', { ascending: true })
      .limit(1)
      .is('deleted_at', null);

    // Próximo pago (filtrar por categoría/módulo)
    const { data: nextPayment } = await supabase
      .from('calendar_events')
      .select('id, title, start_time, end_time, module')
      .eq('user_id', userId)
      .eq('module', 'finance')
      .gte('start_time', now.toISOString())
      .order('start_time', { ascending: true })
      .limit(1)
      .is('deleted_at', null);

    // Próxima clase (filtrar por módulo)
    const { data: nextClass } = await supabase
      .from('calendar_events')
      .select('id, title, start_time, end_time, module')
      .eq('user_id', userId)
      .eq('module', 'university')
      .gte('start_time', now.toISOString())
      .order('start_time', { ascending: true })
      .limit(1)
      .is('deleted_at', null);

    // Próximo hábito programado (filtrar por módulo)
    const { data: nextHabit } = await supabase
      .from('calendar_events')
      .select('id, title, start_time, end_time, module')
      .eq('user_id', userId)
      .eq('module', 'habits')
      .gte('start_time', now.toISOString())
      .order('start_time', { ascending: true })
      .limit(1)
      .is('deleted_at', null);

    return {
      nextEvent: nextEvent && nextEvent.length > 0
        ? {
            id: nextEvent[0].id,
            title: nextEvent[0].title,
            startTime: new Date(nextEvent[0].start_time),
            endTime: new Date(nextEvent[0].end_time),
            module: nextEvent[0].module,
          }
        : null,
      eventsToday: todayEvents
        ? todayEvents.map((e) => ({
            id: e.id,
            title: e.title,
            startTime: new Date(e.start_time),
            endTime: new Date(e.end_time),
            module: e.module,
          }))
        : [],
      hoursOccupied: Math.round(hoursOccupied * 10) / 10,
      timeFree: Math.round(timeFree * 10) / 10,
      upcomingMeeting: nextMeeting && nextMeeting.length > 0
        ? {
            id: nextMeeting[0].id,
            title: nextMeeting[0].title,
            startTime: new Date(nextMeeting[0].start_time),
            endTime: new Date(nextMeeting[0].end_time),
            module: nextMeeting[0].module,
          }
        : null,
      upcomingPayment: nextPayment && nextPayment.length > 0
        ? {
            id: nextPayment[0].id,
            title: nextPayment[0].title,
            startTime: new Date(nextPayment[0].start_time),
            endTime: new Date(nextPayment[0].end_time),
            module: nextPayment[0].module,
          }
        : null,
      upcomingClass: nextClass && nextClass.length > 0
        ? {
            id: nextClass[0].id,
            title: nextClass[0].title,
            startTime: new Date(nextClass[0].start_time),
            endTime: new Date(nextClass[0].end_time),
            module: nextClass[0].module,
          }
        : null,
      upcomingHabit: nextHabit && nextHabit.length > 0
        ? {
            id: nextHabit[0].id,
            title: nextHabit[0].title,
            startTime: new Date(nextHabit[0].start_time),
            endTime: new Date(nextHabit[0].end_time),
            module: nextHabit[0].module,
          }
        : null,
    };
  } catch (error) {
    // Silently return default on error
    return getDefaultCalendarSummary();
  }
}

/**
 * Obtiene eventos de hoy
 *
 * @param userId - ID del usuario
 * @returns Array de eventos de hoy
 */
export async function getTodayEvents(userId: string): Promise<CalendarEvent[]> {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const { data: events, error } = await supabase
      .from('calendar_events')
      .select('id, title, start_time, end_time, module')
      .eq('user_id', userId)
      .gte('start_time', today.toISOString())
      .lt('start_time', tomorrow.toISOString())
      .order('start_time', { ascending: true })
      .is('deleted_at', null);

    if (error || !events) {
      return [];
    }

    return events.map((e) => ({
      id: e.id,
      title: e.title,
      startTime: new Date(e.start_time),
      endTime: new Date(e.end_time),
      module: e.module,
    }));
  } catch (error) {
    return [];
  }
}

/**
 * Obtiene eventos de la próxima semana
 *
 * @param userId - ID del usuario
 * @returns Array de eventos próximos
 */
export async function getUpcomingEvents(userId: string, limit: number = 5): Promise<CalendarEvent[]> {
  try {
    const now = new Date();
    const nextWeek = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);

    const { data: events, error } = await supabase
      .from('calendar_events')
      .select('id, title, start_time, end_time, module')
      .eq('user_id', userId)
      .gte('start_time', now.toISOString())
      .lte('start_time', nextWeek.toISOString())
      .order('start_time', { ascending: true })
      .limit(limit)
      .is('deleted_at', null);

    if (error || !events) {
      return [];
    }

    return events.map((e) => ({
      id: e.id,
      title: e.title,
      startTime: new Date(e.start_time),
      endTime: new Date(e.end_time),
      module: e.module,
    }));
  } catch (error) {
    return [];
  }
}

/**
 * Retorna un resumen de calendario vacío (por defecto)
 */
function getDefaultCalendarSummary(): CalendarSummary {
  return {
    nextEvent: null,
    eventsToday: [],
    hoursOccupied: 0,
    timeFree: 24,
    upcomingMeeting: null,
    upcomingPayment: null,
    upcomingClass: null,
    upcomingHabit: null,
  };
}
