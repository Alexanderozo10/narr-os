/**
 * @file SmartSummaryCards.tsx
 * @description Tarjetas inteligentes de resumen general
 * Tareas, Hábitos, Finanzas, Calendario - con información enriquecida
 */

'use client';

import { motion } from 'framer-motion';
import { CheckCircle2, Zap, DollarSign, Calendar } from 'lucide-react';

interface SmartSummaryCardsProps {
  // Tasks
  totalTasks?: number;
  pendingTasks?: number;
  inProgressTasks?: number;
  completedTasks?: number;
  overdueTasks?: number;

  // Habits
  totalHabits?: number;
  completedHabits?: number;
  pendingHabits?: number;
  currentStreak?: number;

  // Finance
  availableMoney?: number;
  totalExpenses?: number;
  totalIncome?: number;
  monthlyBalance?: number;

  // Calendar
  totalEvents?: number;
  hoursOccupied?: number;
  hoursFree?: number;
}

export function SmartSummaryCards({
  // Tasks
  totalTasks = 0,
  pendingTasks = 0,
  inProgressTasks = 0,
  completedTasks = 0,
  overdueTasks = 0,

  // Habits
  totalHabits = 0,
  completedHabits = 0,
  pendingHabits = 0,
  currentStreak = 0,

  // Finance
  availableMoney = 0,
  totalExpenses = 0,
  totalIncome = 0,
  monthlyBalance = 0,

  // Calendar
  totalEvents = 0,
  hoursOccupied = 0,
  hoursFree = 0,
}: SmartSummaryCardsProps) {
  const taskCompletionPercentage = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
  const habitCompletionPercentage =
    totalHabits > 0 ? Math.round((completedHabits / totalHabits) * 100) : 0;

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 100, damping: 15 },
    },
  };

  return (
    <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-4 gap-4">
      {/* TAREAS */}
      <a
        href="/dashboard/tasks"
        className="group relative bg-gradient-to-br from-blue-500/10 to-blue-400/10 hover:from-blue-500/15 hover:to-blue-400/15 border border-blue-400/30 rounded-xl p-5 transition-all"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-bold text-foreground uppercase tracking-wide">Tareas</h3>
          <CheckCircle2 className="w-5 h-5 text-blue-500" />
        </div>

        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="text-center">
              <p className="font-bold text-foreground">{pendingTasks}</p>
              <p className="text-muted-foreground">Pendientes</p>
            </div>
            <div className="text-center">
              <p className="font-bold text-foreground">{inProgressTasks}</p>
              <p className="text-muted-foreground">En progreso</p>
            </div>
            <div className="text-center">
              <p className="font-bold text-foreground">{completedTasks}</p>
              <p className="text-muted-foreground">Completadas</p>
            </div>
            <div className="text-center">
              <p className="font-bold text-red-500">{overdueTasks}</p>
              <p className="text-muted-foreground">Vencidas</p>
            </div>
          </div>

          {/* Barra de progreso */}
          <div className="w-full bg-slate-700/30 rounded-full h-1.5 overflow-hidden">
            <div
              className="bg-gradient-to-r from-blue-500 to-cyan-500 h-full transition-all duration-500"
              style={{ width: `${taskCompletionPercentage}%` }}
            ></div>
          </div>
          <p className="text-xs text-muted-foreground text-center">{taskCompletionPercentage}% completadas</p>
        </div>
      </a>

      {/* HÁBITOS */}
      <a
        href="/dashboard/habits"
        className="group relative bg-gradient-to-br from-purple-500/10 to-purple-400/10 hover:from-purple-500/15 hover:to-purple-400/15 border border-purple-400/30 rounded-xl p-5 transition-all"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-bold text-foreground uppercase tracking-wide">Hábitos</h3>
          <Zap className="w-5 h-5 text-purple-500" />
        </div>

        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="text-center">
              <p className="font-bold text-foreground">{completedHabits}</p>
              <p className="text-muted-foreground">Completados</p>
            </div>
            <div className="text-center">
              <p className="font-bold text-foreground">{pendingHabits}</p>
              <p className="text-muted-foreground">Pendientes</p>
            </div>
            <div className="col-span-2 text-center">
              <p className="font-bold text-red-500 text-lg">{currentStreak} 🔥</p>
              <p className="text-muted-foreground">Racha actual</p>
            </div>
          </div>

          {/* Barra de progreso */}
          <div className="w-full bg-slate-700/30 rounded-full h-1.5 overflow-hidden">
            <div
              className="bg-gradient-to-r from-purple-500 to-pink-500 h-full transition-all duration-500"
              style={{ width: `${habitCompletionPercentage}%` }}
            ></div>
          </div>
          <p className="text-xs text-muted-foreground text-center">{habitCompletionPercentage}% completados</p>
        </div>
      </a>

      {/* FINANZAS */}
      <a
        href="/dashboard/finance"
        className="group relative bg-gradient-to-br from-green-500/10 to-green-400/10 hover:from-green-500/15 hover:to-green-400/15 border border-green-400/30 rounded-xl p-5 transition-all"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-bold text-foreground uppercase tracking-wide">Finanzas</h3>
          <DollarSign className="w-5 h-5 text-green-500" />
        </div>

        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="text-center">
              <p className="font-bold text-foreground">${Math.abs(availableMoney).toLocaleString()}</p>
              <p className="text-muted-foreground">Disponible</p>
            </div>
            <div className="text-center">
              <p className="font-bold text-red-500">${Math.round(totalExpenses).toLocaleString()}</p>
              <p className="text-muted-foreground">Gastos</p>
            </div>
            <div className="text-center">
              <p className="font-bold text-green-500">${Math.round(totalIncome).toLocaleString()}</p>
              <p className="text-muted-foreground">Ingresos</p>
            </div>
            <div
              className={`text-center ${monthlyBalance > 0 ? 'text-green-500' : 'text-red-500'}`}
            >
              <p className="font-bold">${Math.abs(Math.round(monthlyBalance)).toLocaleString()}</p>
              <p className="text-muted-foreground">Balance</p>
            </div>
          </div>

          {/* Indicador de salud financiera */}
          <div className="bg-slate-700/30 rounded-full h-1.5 overflow-hidden">
            <div
              className="bg-gradient-to-r from-green-500 to-emerald-500 h-full transition-all duration-500"
              style={{ width: `${Math.min((availableMoney / totalIncome) * 100, 100)}%` }}
            ></div>
          </div>
        </div>
      </a>

      {/* CALENDARIO */}
      <a
        href="/dashboard/calendar"
        className="group relative bg-gradient-to-br from-orange-500/10 to-orange-400/10 hover:from-orange-500/15 hover:to-orange-400/15 border border-orange-400/30 rounded-xl p-5 transition-all"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-bold text-foreground uppercase tracking-wide">Calendario</h3>
          <Calendar className="w-5 h-5 text-orange-500" />
        </div>

        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="text-center">
              <p className="font-bold text-foreground">{totalEvents}</p>
              <p className="text-muted-foreground">Eventos</p>
            </div>
            <div className="text-center">
              <p className="font-bold text-foreground">{Math.round(hoursOccupied)}h</p>
              <p className="text-muted-foreground">Ocupadas</p>
            </div>
            <div className="col-span-2 text-center">
              <p className="font-bold text-orange-500 text-lg">{Math.round(hoursFree)}h libres</p>
              <p className="text-muted-foreground">Disponibles</p>
            </div>
          </div>

          {/* Distribución del día */}
          <div className="flex gap-1 h-1.5">
            <div
              className="bg-gradient-to-r from-orange-500 to-red-500 rounded-full transition-all duration-500"
              style={{ width: `${(hoursOccupied / 24) * 100}%` }}
            ></div>
            <div className="flex-1 bg-slate-700/30 rounded-full"></div>
          </div>
          <p className="text-xs text-muted-foreground text-center">
            {Math.round((hoursOccupied / 24) * 100)}% del día ocupado
          </p>
        </div>
      </a>
    </motion.div>
  );
}
