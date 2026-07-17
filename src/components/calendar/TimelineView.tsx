/**
 * @file TimelineView.tsx
 * @description Timeline view for displaying events horizontally
 */

'use client';

import React, { useMemo } from 'react';
import { CalendarEvent, MONTHS_IN_SPANISH } from '@/types';
import { EventCard } from './EventCard';

interface TimelineViewProps {
  events: CalendarEvent[];
  selectedDate: Date;
  onSelectEvent?: (event: CalendarEvent) => void;
}

export function TimelineView({
  events,
  selectedDate,
  onSelectEvent,
}: TimelineViewProps) {
  const timelineEvents = useMemo(() => {
    // Sort events by date
    return [...events].sort(
      (a, b) =>
        new Date(a.startDate).getTime() - new Date(b.startDate).getTime()
    );
  }, [events]);

  const getProgressPercentage = (event: CalendarEvent): number => {
    if (event.status === 'completed') return 100;
    if (event.status === 'cancelled') return 0;

    const now = new Date();
    const startDate = new Date(event.startDate);
    const endDate = new Date(event.endDate);

    if (now < startDate) return 0;
    if (now > endDate) return 100;

    const total = endDate.getTime() - startDate.getTime();
    const elapsed = now.getTime() - startDate.getTime();
    return Math.round((elapsed / total) * 100);
  };

  if (timelineEvents.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <div className="text-4xl mb-4">📋</div>
        <h3 className="text-lg font-semibold text-foreground mb-2">
          No hay eventos
        </h3>
        <p className="text-sm text-muted-foreground">
          Crea tu primer evento para ver la timeline
        </p>
      </div>
    );
  }

  return (
    <div className="flex-1 space-y-6">
      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-primary via-primary to-primary/30" />

        {/* Timeline events */}
        <div className="space-y-8">
          {timelineEvents.map((event, idx) => {
            const progress = getProgressPercentage(event);
            const isActive = event.status === 'in_progress';
            const isPast = event.status === 'completed';

            return (
              <div key={event.id} className="relative pl-24">
                {/* Timeline dot */}
                <div
                  className={`absolute -left-3 top-6 w-6 h-6 rounded-full border-4 border-background ${
                    isPast
                      ? 'bg-green-500'
                      : isActive
                        ? 'bg-primary'
                        : 'bg-muted'
                  }`}
                />

                {/* Event card */}
                <div className="cursor-pointer group" onClick={() => onSelectEvent?.(event)}>
                  {/* Date header */}
                  <div className="flex items-center justify-between mb-2">
                    <div className="text-sm font-semibold text-foreground">
                      {new Date(event.startDate).toLocaleDateString('es-ES', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </div>
                    {event.endDate && event.endDate !== event.startDate && (
                      <div className="text-xs text-muted-foreground">
                        hasta{' '}
                        {new Date(event.endDate).toLocaleDateString('es-ES', {
                          month: 'short',
                          day: 'numeric',
                        })}
                      </div>
                    )}
                  </div>

                  {/* Event title and progress */}
                  <div className="bg-card border border-border rounded-lg p-4 hover:border-primary/50 transition-colors">
                    <h4 className="font-semibold text-foreground group-hover:text-primary mb-2">
                      {event.title}
                    </h4>

                    {event.description && (
                      <p className="text-sm text-muted-foreground mb-3">
                        {event.description}
                      </p>
                    )}

                    {/* Progress bar */}
                    {event.status !== 'scheduled' && event.status !== 'cancelled' && (
                      <div className="w-full bg-muted rounded-full h-2 overflow-hidden mb-2">
                        <div
                          className={`h-full transition-all ${
                            isPast ? 'bg-green-500' : 'bg-primary'
                          }`}
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                    )}

                    {/* Event meta */}
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <div className="flex gap-2">
                        <span className="capitalize">{event.type}</span>
                        {event.category && (
                          <>
                            · <span>{event.category}</span>
                          </>
                        )}
                      </div>
                      <span className="capitalize">{event.status}</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
