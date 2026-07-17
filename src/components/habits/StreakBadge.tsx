/**
 * @file StreakBadge.tsx
 * @description Badge visual para mostrar rachas de completitud con animaciones
 *
 * Muestra rachas consecutivas con efecto de fuego y animaciones.
 */

'use client';

import { motion } from 'framer-motion';

export interface StreakBadgeProps {
  /** Número de días consecutivos */
  streak: number;
  /** Mejor racha alcanzada */
  bestStreak?: number;
  /** Mostrar animación de fuego */
  showFlame?: boolean;
  /** Tamaño del badge */
  size?: 'sm' | 'md' | 'lg';
}

const flameVariants = {
  animate: {
    scale: [1, 1.2, 1],
    rotate: [0, -2, 2, -2, 0],
    transition: {
      duration: 1.5,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
};

/**
 * StreakBadge - Badge de racha con efectos de fuego
 *
 * @example
 * <StreakBadge
 *   streak={21}
 *   bestStreak={45}
 *   size="lg"
 * />
 */
export function StreakBadge({
  streak,
  bestStreak,
  showFlame = true,
  size = 'md',
}: StreakBadgeProps) {
  const sizeClasses = {
    sm: { container: 'p-2', text: 'text-xs', flame: 'text-lg' },
    md: { container: 'p-3', text: 'text-sm', flame: 'text-2xl' },
    lg: { container: 'p-4', text: 'text-base', flame: 'text-3xl' },
  };

  const classes = sizeClasses[size];

  // Determinar color basado en la racha
  const getColor = () => {
    if (streak >= 30) return 'from-red-500 to-orange-500';
    if (streak >= 14) return 'from-orange-500 to-amber-500';
    if (streak >= 7) return 'from-amber-500 to-yellow-500';
    if (streak >= 1) return 'from-yellow-500 to-green-500';
    return 'from-gray-400 to-gray-500';
  };

  const getGlowColor = () => {
    if (streak >= 30) return 'shadow-red-500/50';
    if (streak >= 14) return 'shadow-orange-500/50';
    if (streak >= 7) return 'shadow-amber-500/50';
    if (streak >= 1) return 'shadow-yellow-500/50';
    return 'shadow-gray-500/50';
  };

  return (
    <motion.div
      className={`inline-flex items-center gap-2 bg-gradient-to-r ${getColor()} text-white font-bold rounded-full ${classes.container} shadow-lg ${getGlowColor()} hover:shadow-2xl transition-shadow`}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      whileHover={{ scale: 1.05 }}
    >
      {showFlame && (
        <motion.span
          className={classes.flame}
          variants={flameVariants}
          animate="animate"
        >
          🔥
        </motion.span>
      )}

      <div className="flex flex-col">
        <span className={`${classes.text} leading-tight`}>
          {streak}
        </span>
        <span className="text-xs opacity-90">
          {streak === 1 ? 'día' : 'días'}
        </span>
      </div>

      {bestStreak && bestStreak > streak && (
        <div className="ml-2 pl-2 border-l border-white/30">
          <span className="text-xs opacity-75">
            Mejor: {bestStreak}
          </span>
        </div>
      )}
    </motion.div>
  );
}

/**
 * StreaksBadges - Componente que muestra múltiples rachas
 */
export interface StreaksBadgesProps {
  /** Rachas a mostrar */
  streaks: Array<{ habitTitle: string; current: number; best: number }>;
  /** Tamaño máximo de items a mostrar */
  maxItems?: number;
}

export function StreaksBadges({ streaks, maxItems = 5 }: StreaksBadgesProps) {
  const displayed = streaks.slice(0, maxItems);
  const remaining = Math.max(0, streaks.length - maxItems);

  return (
    <motion.div
      className="flex flex-wrap gap-3"
      initial="hidden"
      animate="visible"
      variants={{
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: {
            staggerChildren: 0.05,
          },
        },
      }}
    >
      {displayed.map((streak, idx) => (
        <motion.div
          key={idx}
          className="flex flex-col gap-1"
          variants={{
            hidden: { opacity: 0, y: 10 },
            visible: { opacity: 1, y: 0 },
          }}
        >
          <span className="text-xs font-semibold text-gray-700 dark:text-gray-300 px-2">
            {streak.habitTitle}
          </span>
          <StreakBadge
            streak={streak.current}
            bestStreak={streak.best}
            size="sm"
          />
        </motion.div>
      ))}

      {remaining > 0 && (
        <motion.div
          className="flex items-center gap-2 px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full text-sm font-semibold"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <span>+{remaining} más</span>
        </motion.div>
      )}
    </motion.div>
  );
}
