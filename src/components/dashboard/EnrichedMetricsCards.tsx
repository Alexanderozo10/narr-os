/**
 * @file EnrichedMetricsCards.tsx
 * @description Tarjetas enriquecidas de métricas principales
 * Life Score con variación, XP con nivel y progreso, Racha con objetivo
 */

'use client';

import { motion } from 'framer-motion';
import { TrendingUp, Zap, TrendingDown } from 'lucide-react';

interface EnrichedMetricsCardsProps {
  lifeScore?: number;
  lifeScorePreviousDay?: number;
  xpTotal?: number;
  level?: number;
  xpProgress?: number;
  streak?: number;
  maxStreak?: number;
  streakGoal?: number;
  completedHabits?: number;
  totalHabits?: number;
}

const getLifeScoreMessage = (score: number) => {
  if (score >= 90) return 'Excelente, vas de maravilla';
  if (score >= 75) return 'Muy bien, sigue así';
  if (score >= 60) return 'Buen progreso';
  if (score >= 45) return 'Puedes mejorar';
  return 'Necesitas enfocarte';
};

const getLifeScoreEmoji = (score: number) => {
  if (score >= 90) return '🔥';
  if (score >= 75) return '💪';
  if (score >= 60) return '👏';
  if (score >= 45) return '📈';
  return '🎯';
};

export function EnrichedMetricsCards({
  lifeScore = 0,
  lifeScorePreviousDay = 0,
  xpTotal = 0,
  level = 1,
  xpProgress = 0,
  streak = 0,
  maxStreak = 0,
  streakGoal = 30,
  completedHabits = 0,
  totalHabits = 0,
}: EnrichedMetricsCardsProps) {
  const lifeScoreDiff = lifeScore - lifeScorePreviousDay;
  const nextRewardAt = level * 100;
  const xpForNextLevel = nextRewardAt - ((level - 1) * 100);

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 100, damping: 15 },
    },
  };

  return (
    <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* Life Score */}
      <motion.div
        whileHover={{ scale: 1.02, y: -4 }}
        className="bg-gradient-to-br from-blue-500/15 to-cyan-500/15 border-2 border-blue-400/40 backdrop-blur-sm rounded-2xl p-6 space-y-4"
      >
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-foreground uppercase tracking-wide">
            Life Score
          </h3>
          <div className="p-3 bg-blue-500/20 rounded-lg">
            <TrendingUp className="w-5 h-5 text-blue-600" />
          </div>
        </div>

        {/* Score y variación */}
        <div className="space-y-2">
          <p className="text-4xl font-bold text-foreground">{lifeScore}/100</p>
          <div className="flex items-center gap-2">
            {lifeScoreDiff > 0 ? (
              <TrendingUp className="w-4 h-4 text-green-500" />
            ) : lifeScoreDiff < 0 ? (
              <TrendingDown className="w-4 h-4 text-red-500" />
            ) : null}
            <p className="text-xs font-semibold text-muted-foreground">
              {lifeScoreDiff > 0 ? '+' : ''}{lifeScoreDiff} vs ayer
            </p>
          </div>
          <p className="text-sm text-muted-foreground">
            {getLifeScoreMessage(lifeScore)} {getLifeScoreEmoji(lifeScore)}
          </p>
        </div>

        {/* Barra de progreso */}
        <div className="w-full bg-slate-700/30 rounded-full h-2 overflow-hidden">
          <div
            className="bg-gradient-to-r from-blue-500 to-cyan-500 h-full transition-all duration-500"
            style={{ width: `${lifeScore}%` }}
          ></div>
        </div>
      </motion.div>

      {/* XP */}
      <motion.div
        whileHover={{ scale: 1.02, y: -4 }}
        className="bg-gradient-to-br from-yellow-500/15 to-orange-500/15 border-2 border-yellow-400/40 backdrop-blur-sm rounded-2xl p-6 space-y-4"
      >
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-foreground uppercase tracking-wide">
            Nivel {level}
          </h3>
          <div className="p-3 bg-yellow-500/20 rounded-lg">
            <Zap className="w-5 h-5 text-yellow-600" />
          </div>
        </div>

        {/* XP y progreso */}
        <div className="space-y-2">
          <p className="text-4xl font-bold text-foreground">{xpTotal.toLocaleString()}</p>
          <p className="text-xs text-muted-foreground">XP acumulado</p>
          <p className="text-xs font-semibold text-yellow-600">
            {Math.round(xpProgress)}% para siguiente nivel
          </p>
        </div>

        {/* Barra de progreso del nivel */}
        <div className="w-full bg-slate-700/30 rounded-full h-2 overflow-hidden">
          <div
            className="bg-gradient-to-r from-yellow-500 to-orange-500 h-full transition-all duration-500"
            style={{ width: `${xpProgress}%` }}
          ></div>
        </div>

        {/* Próxima recompensa */}
        <p className="text-xs text-muted-foreground border-t border-yellow-400/20 pt-2">
          🎁 Siguiente recompensa en {xpForNextLevel - (xpTotal - (level - 1) * 100)} XP
        </p>
      </motion.div>

      {/* Racha */}
      <motion.div
        whileHover={{ scale: 1.02, y: -4 }}
        className="bg-gradient-to-br from-red-500/15 to-rose-500/15 border-2 border-red-400/40 backdrop-blur-sm rounded-2xl p-6 space-y-4"
      >
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-foreground uppercase tracking-wide">
            Racha
          </h3>
          <div className="p-3 bg-red-500/20 rounded-lg">
            <span className="text-xl">🔥</span>
          </div>
        </div>

        {/* Racha actual */}
        <div className="space-y-2">
          <p className="text-4xl font-bold text-foreground">{streak}</p>
          <p className="text-xs text-muted-foreground">Días consecutivos</p>
          <p className="text-xs font-semibold text-red-600">
            {completedHabits}/{totalHabits} hábitos hoy
          </p>
        </div>

        {/* Info de racha */}
        <div className="grid grid-cols-2 gap-2 border-t border-red-400/20 pt-2">
          <div className="text-center">
            <p className="text-lg font-bold text-foreground">{maxStreak}</p>
            <p className="text-xs text-muted-foreground">Mejor racha</p>
          </div>
          <div className="text-center">
            <p className="text-lg font-bold text-foreground">
              {streak}/{streakGoal}
            </p>
            <p className="text-xs text-muted-foreground">Objetivo</p>
          </div>
        </div>

        {/* Barra de progreso del objetivo */}
        <div className="w-full bg-slate-700/30 rounded-full h-1.5 overflow-hidden">
          <div
            className="bg-gradient-to-r from-red-500 to-rose-500 h-full transition-all duration-500"
            style={{ width: `${(streak / streakGoal) * 100}%` }}
          ></div>
        </div>
      </motion.div>
    </motion.div>
  );
}
