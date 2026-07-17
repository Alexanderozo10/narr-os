/**
 * @file CalendarGrid.tsx
 * @description Cuadrícula del calendario rediseñada con mejor visual
 * Cada día es una tarjeta con indicadores de eventos
 */

'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { CalendarEvent } from '@/types';
import { EventCard } from './EventCard';

interface CalendarGridProps {
  events: CalendarEvent[];
  selectedDate: Date;
  onSelectDate: (date: Date) => void;
  onSelectEvent: (event: CalendarEvent) => void;
  viewMode?: 'month' | 'week';
}

export function CalendarGrid({
  events,
  selectedDate,
  onSelectDate,
  onSelectEvent,
  viewMode = 'month',
}: CalendarGridProps) {
  const firstDayOfMonth = new Date(selectedDate.getFullYear(), selectedDate.getMonth(), 1);
  const lastDayOfMonth = new Date(selectedDate.getFullYear(), selectedDate.getMonth() + 1, 0);
  const daysInMonth = lastDayOfMonth.getDate();
  const startingDayOfWeek = firstDayOfMonth.getDay();

  const days = [];
  for (let i = 0; i < startingDayOfWeek; i++) {
    days.push(null);
  }
  for (let i = 1; i <= daysInMonth; i++) {
    days.push(new Date(selectedDate.getFullYear(), selectedDate.getMonth(), i));
  }

  const getDayEvents = (date: Date | null) => {
    if (!date) return [];
    const dateStr = date.toISOString().split('T')[0];
    return events.filter((e) => e.startDate === dateStr);
  };

  const isToday = (date: Date | null) => {
    if (!date) return false;
    const today = new Date();
    return (
      date.getFullYear() === today.getFullYear() &&
      date.getMonth() === today.getMonth() &&
      date.getDate() === today.getDate()
    );
  };

  const isSelected = (date: Date | null) => {
    if (!date) return false;
    return (
      date.getFullYear() === selectedDate.getFullYear() &&
      date.getMonth() === selectedDate.getMonth() &&
      date.getDate() === selectedDate.getDate()
    );
  };

  const weekDays = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.02,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { type: 'spring', stiffness: 100, damping: 15 },
    },
  };

  return (
    <div className="w-full p-6 space-y-4">
      {/* Encabezados de Días - Mejorado */}
      <div className="grid grid-cols-7 gap-2.5 mb-4">
        {weekDays.map((day) => (
          <div key={day} className="text-center py-3">
            <p className="text-xs font-bold text-foreground/60 uppercase tracking-widest">
              {day}
            </p>
          </div>
        ))}
      </div>

      {/* Cuadrícula de Días */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-7 gap-2.5"
      >
        {days.map((date, index) => {
          const dayEvents = getDayEvents(date);
          const today = isToday(date);
          const selected = isSelected(date);

          return (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ scale: 1.04, y: -4 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => date && onSelectDate(date)}
              className={`group relative min-h-36 rounded-2xl cursor-pointer overflow-hidden transition-all duration-300 backdrop-blur-sm ${
                !date
                  ? 'bg-transparent border-transparent'
                  : today
                    ? 'bg-gradient-to-br from-blue-500/20 via-blue-600/15 to-indigo-500/15 border-2 border-blue-400/60 shadow-xl shadow-blue-500/20 ring-2 ring-blue-300/30'
                    : selected
                      ? 'bg-gradient-to-br from-slate-200/30 to-slate-100/20 dark:from-slate-700/30 dark:to-slate-800/20 border-2 border-slate-400/50 shadow-lg'
                      : 'bg-gradient-to-br from-slate-50/50 to-slate-100/30 dark:from-slate-900/30 dark:to-slate-950/20 border-2 border-border/40 hover:border-border/80 hover:bg-slate-100/50 dark:hover:bg-slate-800/40'
              }`}
            >
              {/* Efecto shine al hover */}
              <motion.div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
                style={{
                  background: 'radial-gradient(circle at 50% 0%, rgba(255,255,255,0.2), transparent 70%)',
                }}
              />

              {date && (
                <div className="relative z-10 p-3.5 h-full flex flex-col space-y-3">
                  {/* Número del Día - Mejorado */}
                  <div className="flex items-start justify-between">
                    <motion.span
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 0.05 + (index % 7) * 0.02 }}
                      className={`text-lg font-bold leading-none transition-all ${
                        today
                          ? 'text-white bg-gradient-to-br from-blue-500 to-indigo-500 px-3 py-2 rounded-xl shadow-lg shadow-blue-500/30'
                          : 'text-foreground'
                      }`}
                    >
                      {date.getDate()}
                    </motion.span>

                    {/* Indicadores de Eventos */}
                    {dayEvents.length > 0 && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="flex flex-wrap gap-1 justify-end"
                      >
                        {dayEvents.length > 3 ? (
                          <div className="text-xs font-bold px-2.5 py-1.5 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-full shadow-lg">
                            +{dayEvents.length}
                          </div>
                        ) : (
                          dayEvents.map((event, i) => (
                            <motion.div
                              key={i}
                              whileHover={{ scale: 1.3 }}
                              className="w-2.5 h-2.5 rounded-full bg-gradient-to-br from-blue-400 to-indigo-500 shadow-md"
                              title={event.title}
                            />
                          ))
                        )}
                      </motion.div>
                    )}
                  </div>

                  {/* Eventos Miniatura */}
                  <div className="flex-1 space-y-1.5 overflow-y-auto">
                    {dayEvents.slice(0, 2).map((event, i) => (
                      <motion.div
                        key={i}
                        whileHover={{ x: 3, scale: 1.02 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectEvent(event);
                        }}
                        className="p-2 bg-white/70 dark:bg-slate-700/70 backdrop-blur-sm group-hover:bg-white dark:group-hover:bg-slate-700 border border-border/40 rounded-lg cursor-pointer hover:border-primary/60 transition-all"
                      >
                        <p className="text-xs font-semibold text-foreground truncate">
                          {event.title}
                        </p>
                        {event.startTime && (
                          <p className="text-xs text-muted-foreground truncate">
                            {event.startTime}
                          </p>
                        )}
                      </motion.div>
                    ))}

                    {dayEvents.length > 2 && (
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        className="w-full text-xs text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-semibold py-1.5 transition-colors"
                      >
                        +{dayEvents.length - 2} más
                      </motion.button>
                    )}
                  </div>
                </div>
              )}
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
