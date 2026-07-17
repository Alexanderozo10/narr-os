/**
 * @file CalendarRightPanel.tsx
 * @description Panel lateral derecho premium con widgets independientes
 * Muestra próximos eventos, estadísticas, agenda, clima y IA recommendations
 * Rediseñado completamente con mejor jerarquía y microinteracciones
 */

'use client';

import React from 'react';
import {
  Clock,
  MapPin,
  Bell,
  Cloud,
  Zap,
  ChevronRight,
  AlertCircle,
  CheckCircle2,
  Calendar as CalendarIcon,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { CalendarEvent } from '@/types';

interface CalendarRightPanelProps {
  todayEvents: CalendarEvent[];
  selectedDate: Date;
  upcomingEventCount: number;
  freeTimeHours: number;
}

export function CalendarRightPanel({
  todayEvents,
  selectedDate,
  upcomingEventCount,
  freeTimeHours,
}: CalendarRightPanelProps) {
  const nextEvent = todayEvents[0];
  const sortedEvents = [...todayEvents].sort((a, b) => {
    if (!a.startTime || !b.startTime) return 0;
    return a.startTime.localeCompare(b.startTime);
  });

  const containerVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 100, damping: 16 },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="w-full bg-gradient-to-b from-slate-50/50 via-background to-slate-100/30 dark:from-slate-900/30 dark:via-background dark:to-slate-950/30 border-l border-border/60 p-5 space-y-5"
    >
      {/* Widget: Próximo Evento */}
      {nextEvent ? (
        <motion.div variants={itemVariants} className="space-y-3">
          <div className="flex items-center justify-between px-1">
            <h3 className="text-xs font-bold text-foreground uppercase tracking-wider">
              Próximo Evento
            </h3>
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="p-1.5 bg-blue-500/20 rounded-lg"
            >
              <Bell className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            </motion.div>
          </div>

          <motion.div
            whileHover={{ scale: 1.02, y: -2 }}
            className="bg-gradient-to-br from-blue-500/15 via-blue-600/10 to-indigo-500/15 border-2 border-blue-400/40 backdrop-blur-sm rounded-2xl p-4 space-y-3 cursor-pointer hover:shadow-lg hover:shadow-blue-500/15 transition-all"
          >
            <h4 className="font-semibold text-foreground text-sm">
              {nextEvent.title}
            </h4>

            {nextEvent.startTime && (
              <motion.div
                className="flex items-center gap-3 text-sm text-muted-foreground"
                whileHover={{ x: 2 }}
              >
                <Clock className="w-4 h-4 flex-shrink-0" />
                <span>
                  {nextEvent.startTime}
                  {nextEvent.endTime && ` - ${nextEvent.endTime}`}
                </span>
              </motion.div>
            )}

            {nextEvent.location && (
              <motion.div
                className="flex items-center gap-3 text-sm text-muted-foreground"
                whileHover={{ x: 2 }}
              >
                <MapPin className="w-4 h-4 flex-shrink-0" />
                <span className="truncate">{nextEvent.location}</span>
              </motion.div>
            )}

            <motion.button
              whileHover={{ x: 4 }}
              className="flex items-center gap-2 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors pt-2"
            >
              Ver detalles
              <ChevronRight className="w-3.5 h-3.5" />
            </motion.button>
          </motion.div>
        </motion.div>
      ) : (
        <motion.div variants={itemVariants} className="space-y-3">
          <h3 className="text-xs font-bold text-foreground uppercase tracking-wider px-1">
            Agenda
          </h3>
          <div className="bg-gradient-to-br from-slate-100/50 to-slate-50/30 dark:from-slate-800/30 dark:to-slate-900/30 border-2 border-dashed border-border/40 rounded-2xl p-6 text-center">
            <p className="text-sm text-muted-foreground">
              No hay eventos programados para hoy
            </p>
          </div>
        </motion.div>
      )}

      {/* Widget: Estadísticas del Día */}
      <motion.div variants={itemVariants} className="space-y-3">
        <h3 className="text-xs font-bold text-foreground uppercase tracking-wider px-1">
          Estadísticas
        </h3>

        <div className="space-y-2.5">
          {/* Eventos */}
          <motion.div
            whileHover={{ scale: 1.02, x: 2 }}
            className="bg-gradient-to-br from-yellow-500/15 to-orange-500/15 border-2 border-yellow-400/40 rounded-xl p-3.5 flex items-center justify-between cursor-pointer hover:shadow-md hover:shadow-yellow-500/10 transition-all"
          >
            <div className="flex items-center gap-3">
              <div className="p-2 bg-yellow-500/20 rounded-lg">
                <Zap className="w-4 h-4 text-yellow-600 dark:text-yellow-400" />
              </div>
              <span className="text-xs font-semibold text-foreground">
                Eventos hoy
              </span>
            </div>
            <span className="text-lg font-bold text-foreground">
              {todayEvents.length}
            </span>
          </motion.div>

          {/* Tiempo Libre */}
          <motion.div
            whileHover={{ scale: 1.02, x: 2 }}
            className="bg-gradient-to-br from-teal-500/15 to-cyan-500/15 border-2 border-teal-400/40 rounded-xl p-3.5 flex items-center justify-between cursor-pointer hover:shadow-md hover:shadow-teal-500/10 transition-all"
          >
            <div className="flex items-center gap-3">
              <div className="p-2 bg-teal-500/20 rounded-lg">
                <Clock className="w-4 h-4 text-teal-600 dark:text-teal-400" />
              </div>
              <span className="text-xs font-semibold text-foreground">
                Tiempo libre
              </span>
            </div>
            <span className="text-lg font-bold text-foreground">
              {freeTimeHours}h
            </span>
          </motion.div>

          {/* Próximos */}
          <motion.div
            whileHover={{ scale: 1.02, x: 2 }}
            className="bg-gradient-to-br from-purple-500/15 to-pink-500/15 border-2 border-purple-400/40 rounded-xl p-3.5 flex items-center justify-between cursor-pointer hover:shadow-md hover:shadow-purple-500/10 transition-all"
          >
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-500/20 rounded-lg">
                <CalendarIcon className="w-4 h-4 text-purple-600 dark:text-purple-400" />
              </div>
              <span className="text-xs font-semibold text-foreground">
                Próximos
              </span>
            </div>
            <span className="text-lg font-bold text-foreground">
              {upcomingEventCount}
            </span>
          </motion.div>
        </div>
      </motion.div>

      {/* Widget: Agenda del Día */}
      {sortedEvents.length > 0 && (
        <motion.div variants={itemVariants} className="space-y-3">
          <h3 className="text-xs font-bold text-foreground uppercase tracking-wider px-1">
            Agenda Detallada
          </h3>

          <div className="space-y-2 max-h-48 overflow-y-auto">
            {sortedEvents.map((event, index) => (
              <motion.div
                key={index}
                whileHover={{ x: 3, scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                className="bg-white/60 dark:bg-slate-700/60 backdrop-blur-sm border border-border/40 rounded-lg p-3 cursor-pointer hover:border-border/80 hover:bg-white dark:hover:bg-slate-700 transition-all"
              >
                <div className="flex items-start gap-3">
                  <div className="mt-1 text-lg flex-shrink-0">
                    {event.type === 'task'
                      ? '✓'
                      : event.type === 'habit'
                        ? '⚡'
                        : event.type === 'finance'
                          ? '💰'
                          : '📌'}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-foreground truncate">
                      {event.title}
                    </p>
                    {event.startTime && (
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {event.startTime}
                      </p>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Widget: Clima */}
      <motion.div variants={itemVariants} className="space-y-3">
        <h3 className="text-xs font-bold text-foreground uppercase tracking-wider px-1">
          Clima
        </h3>

        <motion.div
          whileHover={{ scale: 1.02 }}
          className="bg-gradient-to-br from-blue-500/20 via-cyan-500/15 to-sky-500/20 border-2 border-blue-400/40 backdrop-blur-sm rounded-2xl p-4 text-center space-y-2 cursor-pointer hover:shadow-lg hover:shadow-blue-500/15 transition-all"
        >
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="flex justify-center"
          >
            <Cloud className="w-10 h-10 text-blue-500" />
          </motion.div>
          <p className="text-sm font-semibold text-foreground">
            Parcialmente Nublado
          </p>
          <p className="text-2xl font-bold text-foreground">22°C</p>
          <p className="text-xs text-muted-foreground leading-tight">
            Ideal para actividades al aire libre
          </p>
        </motion.div>
      </motion.div>

      {/* Widget: Recomendación IA */}
      <motion.div variants={itemVariants} className="space-y-3">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-xs font-bold text-foreground uppercase tracking-wider">
            Sugerencia IA
          </h3>
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <AlertCircle className="w-4 h-4 text-amber-500" />
          </motion.div>
        </div>

        <motion.div
          whileHover={{ scale: 1.02, y: -2 }}
          className="bg-gradient-to-br from-amber-500/15 via-orange-600/10 to-yellow-500/15 border-2 border-amber-400/40 backdrop-blur-sm rounded-2xl p-4 space-y-3 cursor-pointer hover:shadow-lg hover:shadow-amber-500/15 transition-all"
        >
          <p className="text-sm font-semibold text-foreground">
            📊 Optimiza tu día
          </p>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Tienes 3 horas libres consecutivas. Perfecto para tareas profundas
            sin interrupciones.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-full mt-2 px-3 py-2.5 text-xs font-semibold text-white bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 rounded-lg transition-all shadow-md"
          >
            Crear bloque de enfoque
          </motion.button>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
