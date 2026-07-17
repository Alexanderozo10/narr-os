/**
 * @file CalendarKPICards.tsx
 * @description KPI Cards Premium rediseñadas con progress bars, iconos y microinteracciones
 * Ahora con visual de nivel profesional SaaS, matching con otros módulos
 */

'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
  Calendar,
  CheckCircle2,
  Activity,
  Clock,
  Zap,
  AlertCircle,
  TrendingUp,
} from 'lucide-react';

interface CalendarKPICardsProps {
  eventsTodayCount: number;
  tasksScheduledCount: number;
  habitsPendingCount: number;
  hoursOccupied: number;
  timeFree: number;
  importantEventsCount: number;
}

export function CalendarKPICards({
  eventsTodayCount,
  tasksScheduledCount,
  habitsPendingCount,
  hoursOccupied,
  timeFree,
  importantEventsCount,
}: CalendarKPICardsProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 120, damping: 14 },
    },
  };

  // Cada card tiene su propia configuración de colores, límite y descripción
  const cards = [
    {
      title: 'Eventos Hoy',
      value: eventsTodayCount,
      limit: 8,
      icon: Calendar,
      gradient: 'from-blue-500/15 to-cyan-500/15',
      borderColor: 'border-blue-300/40',
      iconBg: 'bg-blue-500/20',
      iconColor: 'text-blue-600 dark:text-blue-400',
      progressColor: 'from-blue-400 to-cyan-400',
      description: 'Ocupación de tu día',
      trend: '+12%',
    },
    {
      title: 'Tareas Pendientes',
      value: tasksScheduledCount,
      limit: 10,
      icon: CheckCircle2,
      gradient: 'from-green-500/15 to-emerald-500/15',
      borderColor: 'border-green-300/40',
      iconBg: 'bg-green-500/20',
      iconColor: 'text-green-600 dark:text-green-400',
      progressColor: 'from-green-400 to-emerald-400',
      description: 'A completar hoy',
      trend: '+5%',
    },
    {
      title: 'Hábitos Activos',
      value: habitsPendingCount,
      limit: 12,
      icon: Zap,
      gradient: 'from-yellow-500/15 to-orange-500/15',
      borderColor: 'border-yellow-300/40',
      iconBg: 'bg-yellow-500/20',
      iconColor: 'text-yellow-600 dark:text-yellow-400',
      progressColor: 'from-yellow-400 to-orange-400',
      description: 'Registros del día',
      trend: '+3%',
    },
    {
      title: 'Horas Ocupadas',
      value: `${hoursOccupied}h`,
      limit: 8,
      icon: Clock,
      gradient: 'from-purple-500/15 to-pink-500/15',
      borderColor: 'border-purple-300/40',
      iconBg: 'bg-purple-500/20',
      iconColor: 'text-purple-600 dark:text-purple-400',
      progressColor: 'from-purple-400 to-pink-400',
      description: 'Comprometidas',
      trend: '0%',
    },
    {
      title: 'Tiempo Libre',
      value: `${timeFree}h`,
      limit: 8,
      icon: Activity,
      gradient: 'from-teal-500/15 to-cyan-500/15',
      borderColor: 'border-teal-300/40',
      iconBg: 'bg-teal-500/20',
      iconColor: 'text-teal-600 dark:text-teal-400',
      progressColor: 'from-teal-400 to-cyan-400',
      description: 'Disponibles',
      trend: '-8%',
    },
    {
      title: 'Eventos Urgentes',
      value: importantEventsCount,
      limit: 5,
      icon: AlertCircle,
      gradient: 'from-red-500/15 to-rose-500/15',
      borderColor: 'border-red-300/40',
      iconBg: 'bg-red-500/20',
      iconColor: 'text-red-600 dark:text-red-400',
      progressColor: 'from-red-400 to-rose-400',
      description: 'Requieren atención',
      trend: `${importantEventsCount > 0 ? '+' : ''}0%`,
    },
  ];

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="px-8 py-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3.5"
    >
      {cards.map((card, index) => {
        const IconComponent = card.icon;
        // Calcular progreso
        const progress = Math.min((parseInt(card.value.toString()) / card.limit) * 100, 100);

        return (
          <motion.div
            key={index}
            variants={cardVariants}
            whileHover={{ scale: 1.03, y: -6 }}
            whileTap={{ scale: 0.98 }}
            className={`group relative bg-gradient-to-br ${card.gradient} backdrop-blur-sm border-2 ${card.borderColor} rounded-xl p-3.5 cursor-pointer transition-all hover:shadow-lg hover:shadow-slate-400/10 dark:hover:shadow-black/20 overflow-hidden`}
          >
            {/* Fondo decorativo animado */}
            <motion.div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
              style={{
                background: 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.1), transparent 80%)',
              }}
            />

            {/* Contenido Principal */}
            <div className="relative z-10 space-y-2.5">
              {/* Encabezado con Icono */}
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1">
                  <h3 className="text-xs font-bold text-foreground uppercase tracking-wider leading-tight">
                    {card.title}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {card.description}
                  </p>
                </div>

                {/* Icono animado */}
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 8 }}
                  whileTap={{ scale: 0.95 }}
                  className={`p-2 ${card.iconBg} rounded-lg flex-shrink-0 backdrop-blur-sm`}
                >
                  <IconComponent className={`w-4 h-4 ${card.iconColor}`} />
                </motion.div>
              </div>

              {/* Valor Principal */}
              <div className="flex items-baseline justify-between gap-2">
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.1 + index * 0.05 }}
                  className="text-2xl font-bold text-foreground"
                >
                  {card.value}
                </motion.div>

                {/* Tendencia */}
                <motion.div
                  className={`text-xs font-semibold flex items-center gap-0.5 px-1.5 py-0.5 rounded-md ${
                    card.trend.startsWith('+')
                      ? 'text-green-700 dark:text-green-400 bg-green-500/15'
                      : card.trend === '0%'
                        ? 'text-slate-600 dark:text-slate-400 bg-slate-500/15'
                        : 'text-orange-700 dark:text-orange-400 bg-orange-500/15'
                  }`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 + index * 0.05 }}
                >
                  {card.trend.startsWith('+') && <TrendingUp className="w-3 h-3" />}
                  {card.trend}
                </motion.div>
              </div>

              {/* Progress Bar */}
              <div className="space-y-1.5">
                <div className="relative h-2 bg-background/40 backdrop-blur-sm rounded-full overflow-hidden border border-border/30">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{
                      duration: 0.8,
                      delay: 0.15 + index * 0.08,
                      ease: 'easeOut',
                    }}
                    className={`h-full bg-gradient-to-r ${card.progressColor} shadow-lg`}
                  />

                  {/* Shine effect en progress bar */}
                  <motion.div
                    animate={{ x: ['0%', '100%'] }}
                    transition={{
                      duration: 2,
                      delay: 1 + index * 0.1,
                      repeat: Infinity,
                      ease: 'linear',
                    }}
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100"
                  />
                </div>

                {/* Etiqueta de progreso */}
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">
                    {progress.toFixed(0)}% del límite
                  </span>
                  <span className="text-xs font-medium text-foreground">
                    {card.value} de {card.limit}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        );
      })}
    </motion.div>
  );
}
