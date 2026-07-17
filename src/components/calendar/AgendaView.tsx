/**
 * @file AgendaView.tsx
 * @description Agenda view for displaying events as a list grouped by date
 */

'use client';

import React, { useMemo } from 'react';
import { ChevronDown } from 'lucide-react';
import { CalendarEvent, MONTHS_IN_SPANISH } from '@/types';
import { EventCard } from './EventCard';

interface AgendaViewProps {
  events: CalendarEvent[];
  selectedDate: Date;
  onSelectEvent?: (event: CalendarEvent) => void;
}

export function AgendaView({
  events,
  selectedDate,
  onSelectEvent,
}: AgendaViewProps) {
  const groupedEvents = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const weekEnd = new Date(today);
    weekEnd.setDate(weekEnd.getDate() + 7);

    const nextWeekEnd = new Date(weekEnd);
    nextWeekEnd.setDate(nextWeekEnd.getDate() + 7);

    const groups: {
      name: string;
      description: string;
      events: CalendarEvent[];
    }[] = [
      {
        name: 'Hoy',
        description: today.toLocaleDateString('es-ES'),
        events: events.filter((e) => {
          const eventDate = new Date(e.startDate);
          eventDate.setHours(0, 0, 0, 0);
          return eventDate.getTime() === today.getTime();
        }),
      },
      {
        name: 'Mañana',
        description: tomorrow.toLocaleDateString('es-ES'),
        events: events.filter((e) => {
          const eventDate = new Date(e.startDate);
          eventDate.setHours(0, 0, 0, 0);
          return eventDate.getTime() === tomorrow.getTime();
        }),
      },
      {
        name: 'Esta semana',
        description: `Hasta ${weekEnd.toLocaleDateString('es-ES')}`,
        events: events.filter((e) => {
          const eventDate = new Date(e.startDate);
          eventDate.setHours(0, 0, 0, 0);
          return (
            eventDate > tomorrow &&
            eventDate <= weekEnd
          );
        }),
      },
      {
        name: 'Próxima semana',
        description: `Hasta ${nextWeekEnd.toLocaleDateString('es-ES')}`,
        events: events.filter((e) => {
          const eventDate = new Date(e.startDate);
          eventDate.setHours(0, 0, 0, 0);
          return (
            eventDate > weekEnd &&
            eventDate <= nextWeekEnd
          );
        }),
      },
      {
        name: 'Próximos eventos',
        description: 'Más allá de 2 semanas',
        events: events.filter((e) => {
          const eventDate = new Date(e.startDate);
          eventDate.setHours(0, 0, 0, 0);
          return eventDate > nextWeekEnd;
        }),
      },
    ];

    return groups.filter((g) => g.events.length > 0);
  }, [events]);

  return (
    <div className="flex-1 space-y-6">
      {groupedEvents.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <div className="text-4xl mb-4">📭</div>
          <h3 className="text-lg font-semibold text-foreground mb-2">
            No hay eventos
          </h3>
          <p className="text-sm text-muted-foreground">
            Crea tu primer evento para comenzar a planificar
          </p>
        </div>
      ) : (
        groupedEvents.map((group, idx) => (
          <div key={group.name} className="rounded-lg border border-border overflow-hidden">
            {/* Group Header */}
            <div className="bg-muted/50 px-4 py-3 border-b border-border">
              <h3 className="font-semibold text-foreground">{group.name}</h3>
              <p className="text-sm text-muted-foreground mt-1">
                {group.description} · {group.events.length} evento
                {group.events.length > 1 ? 's' : ''}
              </p>
            </div>

            {/* Events */}
            <div className="divide-y divide-border">
              {group.events.map((event) => (
                <div
                  key={event.id}
                  className="p-4 hover:bg-accent/50 transition-colors"
                  onClick={() => onSelectEvent?.(event)}
                >
                  <div className="flex items-start gap-3">
                    {/* Date indicator */}
                    <div className="flex-shrink-0 flex flex-col items-center">
                      <div className="text-xs font-semibold text-muted-foreground uppercase">
                        {new Date(event.startDate).toLocaleDateString('es-ES', {
                          weekday: 'short',
                        })}
                      </div>
                      <div className="text-lg font-bold text-foreground">
                        {new Date(event.startDate).getDate()}
                      </div>
                    </div>

                    {/* Event info */}
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-foreground hover:text-primary cursor-pointer">
                        {event.title}
                      </h4>
                      <p className="text-sm text-muted-foreground mt-1">
                        {event.startTime && (
                          <>
                            {event.startTime}
                            {event.endTime && ` - ${event.endTime}`}
                          </>
                        )}
                        {event.location && (
                          <>
                            {' '}· {event.location}
                          </>
                        )}
                      </p>
                      {event.description && (
                        <p className="text-sm text-muted-foreground mt-2 line-clamp-2">
                          {event.description}
                        </p>
                      )}
                    </div>

                    {/* Status badge */}
                    {event.status === 'completed' && (
                      <div className="px-2 py-1 bg-green-500/10 text-green-700 text-xs font-medium rounded">
                        Completado
                      </div>
                    )}
                    {event.status === 'cancelled' && (
                      <div className="px-2 py-1 bg-red-500/10 text-red-700 text-xs font-medium rounded">
                        Cancelado
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))
      )}
    </div>
  );
}
