/**
 * @file CalendarHabitView.tsx
 * @description Vista de hábitos en calendario (estilo GitHub contributions)
 *
 * Muestra:
 * - Hábitos completados/pendientes por día
 * - Colores según estado
 * - Tooltips con detalles
 * - Modal con lista de hábitos del día
 */

import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import * as habitIntegration from '@/services/habits/habitIntegrationService';

interface CalendarHabitViewProps {
  userId: string;
  initialYear?: number;
  initialMonth?: number;
  onDayClick?: (date: Date, habits: any[]) => void;
}

interface DayData {
  date: Date;
  totalHabits: number;
  completedHabits: number;
  pendingHabits: number;
  completionRate: number;
  logs: any[];
}

const getDaysInMonth = (year: number, month: number) => {
  return new Date(year, month, 0).getDate();
};

const getFirstDayOfMonth = (year: number, month: number) => {
  return new Date(year, month - 1, 1).getDay();
};

const getCompletionColor = (completionRate: number): string => {
  if (completionRate === 0) return 'bg-gray-100 dark:bg-gray-800';
  if (completionRate < 33) return 'bg-red-200 dark:bg-red-900';
  if (completionRate < 66) return 'bg-yellow-200 dark:bg-yellow-900';
  if (completionRate < 100) return 'bg-blue-200 dark:bg-blue-900';
  return 'bg-green-500 dark:bg-green-700';
};

export const CalendarHabitView: React.FC<CalendarHabitViewProps> = ({
  userId,
  initialYear = new Date().getFullYear(),
  initialMonth = new Date().getMonth() + 1,
  onDayClick,
}) => {
  const [year, setYear] = useState(initialYear);
  const [month, setMonth] = useState(initialMonth);
  const [calendarData, setCalendarData] = useState<Map<string, DayData>>(
    new Map()
  );
  const [isLoading, setIsLoading] = useState(false);
  const [hoveredDay, setHoveredDay] = useState<string | null>(null);
  const [tooltip, setTooltip] = useState<{
    x: number;
    y: number;
    day: string;
    data: DayData;
  } | null>(null);

  // Cargar datos del calendario
  useEffect(() => {
    const loadData = async () => {
      try {
        setIsLoading(true);
        const data = await habitIntegration.getCalendarData(userId, year, month);
        setCalendarData(data);
      } catch (err) {
        console.error('Error loading calendar data:', err);
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, [userId, year, month]);

  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);
  const monthName = new Date(year, month - 1).toLocaleString('es-ES', {
    month: 'long',
    year: 'numeric',
  });

  const handlePrevMonth = () => {
    if (month === 1) {
      setMonth(12);
      setYear(year - 1);
    } else {
      setMonth(month - 1);
    }
  };

  const handleNextMonth = () => {
    if (month === 12) {
      setMonth(1);
      setYear(year + 1);
    } else {
      setMonth(month + 1);
    }
  };

  const getDayData = (day: number): DayData | null => {
    const dateStr = `${year}-${String(month).padStart(2, '0')}-${String(
      day
    ).padStart(2, '0')}`;
    return calendarData.get(dateStr) || null;
  };

  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const emptyDays = Array.from({ length: firstDay === 0 ? 6 : firstDay - 1 });

  return (
    <div className="rounded-lg border border-border bg-card p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold capitalize">{monthName}</h2>
        <div className="flex items-center gap-2">
          <button
            onClick={handlePrevMonth}
            className="p-1 hover:bg-muted rounded-md transition-colors"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            onClick={handleNextMonth}
            className="p-1 hover:bg-muted rounded-md transition-colors"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Weekday headers */}
      <div className="grid grid-cols-7 gap-1 mb-2">
        {['L', 'M', 'X', 'J', 'V', 'S', 'D'].map((day) => (
          <div
            key={day}
            className="text-center text-xs font-semibold text-muted-foreground py-2"
          >
            {day}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7 gap-1 relative">
        {/* Empty days */}
        {emptyDays.map((_, i) => (
          <div key={`empty-${i}`} className="aspect-square rounded-md bg-muted/30"></div>
        ))}

        {/* Days with data */}
        {days.map((day) => {
          const dayData = getDayData(day);
          const date = new Date(year, month - 1, day);
          const dateStr = `${year}-${String(month).padStart(2, '0')}-${String(
            day
          ).padStart(2, '0')}`;

          return (
            <div
              key={day}
              className="relative group"
              onMouseEnter={(e) => {
                if (dayData) {
                  setHoveredDay(dateStr);
                  const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
                  setTooltip({
                    x: rect.left,
                    y: rect.top,
                    day: dateStr,
                    data: dayData,
                  });
                }
              }}
              onMouseLeave={() => {
                setHoveredDay(null);
                setTooltip(null);
              }}
              onClick={() => {
                if (dayData) {
                  onDayClick?.(date, dayData.logs);
                }
              }}
            >
              <button
                disabled={isLoading}
                className={`
                  w-full aspect-square rounded-md text-xs font-semibold
                  transition-all hover:ring-2 hover:ring-primary
                  ${dayData
                    ? `${getCompletionColor(dayData.completionRate)} cursor-pointer`
                    : 'bg-muted/50 cursor-default'
                  }
                  disabled:opacity-50
                `}
              >
                {dayData && dayData.totalHabits > 0 && (
                  <span className="text-foreground">
                    {dayData.completedHabits}/{dayData.totalHabits}
                  </span>
                )}
                {(!dayData || dayData.totalHabits === 0) && (
                  <span className="text-muted-foreground">{day}</span>
                )}
              </button>

              {/* Tooltip */}
              {hoveredDay === dateStr && tooltip && (
                <div className="absolute z-10 left-full top-0 ml-2 bg-popover border border-border rounded-lg p-3 w-48 text-xs shadow-lg">
                  <p className="font-semibold mb-2">{date.toLocaleDateString('es-ES')}</p>
                  <div className="space-y-1">
                    <div className="flex justify-between">
                      <span>Total:</span>
                      <span className="font-semibold">
                        {tooltip.data.completedHabits}/{tooltip.data.totalHabits}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Completados:</span>
                      <span className="text-green-600 dark:text-green-400 font-semibold">
                        {tooltip.data.completedHabits}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Pendientes:</span>
                      <span className="text-red-600 dark:text-red-400 font-semibold">
                        {tooltip.data.pendingHabits}
                      </span>
                    </div>
                    <div className="flex justify-between pt-1 border-t border-border">
                      <span>Progreso:</span>
                      <span className="font-semibold">
                        {Math.round(tooltip.data.completionRate)}%
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div className="mt-6 flex items-center justify-center gap-4 text-xs">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-gray-100 dark:bg-gray-800"></div>
          <span>Sin datos</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-red-200 dark:bg-red-900"></div>
          <span>0-33%</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-yellow-200 dark:bg-yellow-900"></div>
          <span>33-66%</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-blue-200 dark:bg-blue-900"></div>
          <span>66-99%</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-green-500 dark:bg-green-700"></div>
          <span>100%</span>
        </div>
      </div>

      {isLoading && (
        <div className="text-center text-sm text-muted-foreground py-4">
          Cargando datos...
        </div>
      )}
    </div>
  );
};

export default CalendarHabitView;
