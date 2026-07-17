/**
 * @file YearView.tsx
 * @description Year view for displaying all months at once
 */

'use client';

import React, { useMemo } from 'react';
import { CalendarEvent, MONTHS_IN_SPANISH, DAYS_IN_SPANISH } from '@/types';
import { EventCard } from './EventCard';

interface YearViewProps {
  events: CalendarEvent[];
  selectedDate: Date;
  onSelectDate?: (date: Date) => void;
  onSelectEvent?: (event: CalendarEvent) => void;
}

export function YearView({
  events,
  selectedDate,
  onSelectDate,
  onSelectEvent,
}: YearViewProps) {
  const year = selectedDate.getFullYear();

  const eventsByMonth = useMemo(() => {
    const months = Array(12).fill(null).map((_, i) => ({
      month: i,
      events: events.filter((e) => {
        const eventDate = new Date(e.startDate);
        return eventDate.getFullYear() === year && eventDate.getMonth() === i;
      }),
    }));

    return months;
  }, [events, year]);

  return (
    <div className="flex-1 space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {eventsByMonth.map((monthData) => {
          const monthDate = new Date(year, monthData.month, 1);
          const daysInMonth = new Date(year, monthData.month + 1, 0).getDate();

          return (
            <div
              key={monthData.month}
              className="rounded-lg border border-border overflow-hidden bg-card hover:border-primary/50 transition-colors"
            >
              {/* Month header */}
              <div className="bg-muted/50 px-4 py-3 border-b border-border">
                <h3 className="font-semibold text-foreground">
                  {MONTHS_IN_SPANISH[monthData.month]}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {monthData.events.length} evento
                  {monthData.events.length !== 1 ? 's' : ''}
                </p>
              </div>

              {/* Mini calendar */}
              <div className="p-3">
                {/* Day headers */}
                <div className="grid grid-cols-7 gap-1 mb-2">
                  {DAYS_IN_SPANISH.map((day) => (
                    <div
                      key={day}
                      className="text-xs text-center text-muted-foreground font-medium"
                    >
                      {day.substring(0, 1)}
                    </div>
                  ))}
                </div>

                {/* Days grid */}
                <div className="grid grid-cols-7 gap-1">
                  {Array(new Date(year, monthData.month, 1).getDay())
                    .fill(null)
                    .map((_, i) => (
                      <div key={`empty-${i}`} className="aspect-square" />
                    ))}

                  {Array(daysInMonth)
                    .fill(null)
                    .map((_, i) => {
                      const dayNum = i + 1;
                      const dateStr = new Date(year, monthData.month, dayNum)
                        .toISOString()
                        .split('T')[0];
                      const dayEvents = monthData.events.filter(
                        (e) => e.startDate === dateStr
                      );
                      const hasEvents = dayEvents.length > 0;

                      return (
                        <button
                          key={dayNum}
                          onClick={() =>
                            onSelectDate?.(
                              new Date(year, monthData.month, dayNum)
                            )
                          }
                          className={`aspect-square rounded text-xs font-medium flex items-center justify-center transition-colors ${
                            hasEvents
                              ? 'bg-primary/20 text-primary hover:bg-primary/30'
                              : 'hover:bg-muted'
                          }`}
                          title={`${dayNum} ${MONTHS_IN_SPANISH[monthData.month]}: ${dayEvents.length} evento(s)`}
                        >
                          <span>{dayNum}</span>
                          {hasEvents && (
                            <div className="absolute bottom-1 w-1 h-1 bg-primary rounded-full" />
                          )}
                        </button>
                      );
                    })}
                </div>
              </div>

              {/* Events list */}
              {monthData.events.length > 0 && (
                <div className="border-t border-border p-2 space-y-2 max-h-40 overflow-y-auto">
                  {monthData.events.slice(0, 3).map((event) => (
                    <div
                      key={event.id}
                      onClick={() => onSelectEvent?.(event)}
                      className="text-xs p-2 rounded bg-muted/50 hover:bg-muted cursor-pointer transition-colors truncate"
                      title={event.title}
                    >
                      {event.title}
                    </div>
                  ))}
                  {monthData.events.length > 3 && (
                    <div className="text-xs text-muted-foreground px-2 py-1">
                      +{monthData.events.length - 3} más
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
