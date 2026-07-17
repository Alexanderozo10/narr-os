/**
 * @file AchievementBadge.tsx
 * @description Componente para mostrar logros y hitos alcanzados
 *
 * Muestra badges de logros con animaciones y efectos visuales.
 */

'use client';

import { motion } from 'framer-motion';

export interface AchievementBadgeProps {
  /** Título del logro */
  title: string;
  /** Descripción del logro */
  description?: string;
  /** Ícono o emoji del logro */
  icon: string;
  /** Mostrar como desbloqueado */
  unlocked?: boolean;
  /** Fecha de desbloqueo */
  unlockedDate?: Date;
  /** Rareza del logro: común, raro, épico, legendario */
  rarity?: 'common' | 'rare' | 'epic' | 'legendary';
  /** Mostrar tooltip */
  showTooltip?: boolean;
}

const rarityStyles = {
  common: {
    bg: 'from-gray-400 to-gray-600',
    border: 'border-gray-500',
    glow: 'shadow-gray-500/30',
    text: 'text-gray-900',
  },
  rare: {
    bg: 'from-blue-500 to-cyan-500',
    border: 'border-blue-400',
    glow: 'shadow-blue-500/50',
    text: 'text-white',
  },
  epic: {
    bg: 'from-purple-500 to-violet-600',
    border: 'border-purple-400',
    glow: 'shadow-purple-500/50',
    text: 'text-white',
  },
  legendary: {
    bg: 'from-amber-400 to-orange-600',
    border: 'border-amber-300',
    glow: 'shadow-amber-500/50',
    text: 'text-white',
  },
};

/**
 * AchievementBadge - Badge de logro
 *
 * @example
 * <AchievementBadge
 *   title="7 Días Consecutivos"
 *   description="Completa un hábito 7 días seguidos"
 *   icon="🔥"
 *   rarity="rare"
 *   unlocked
 * />
 */
export function AchievementBadge({
  title,
  description,
  icon,
  unlocked = false,
  unlockedDate,
  rarity = 'common',
  showTooltip = true,
}: AchievementBadgeProps) {
  const style = rarityStyles[rarity];

  return (
    <motion.div
      className="group relative"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.1 }}
      transition={{ duration: 0.3 }}
    >
      {/* Badge principal */}
      <div
        className={`relative w-20 h-20 flex items-center justify-center rounded-2xl bg-gradient-to-br ${style.bg} border-2 ${style.border} ${style.glow} shadow-lg transition-all ${
          unlocked ? 'opacity-100' : 'opacity-50 grayscale'
        }`}
      >
        {/* Brillo interior en desbloqueados */}
        {unlocked && (
          <>
            <motion.div
              className="absolute inset-0 rounded-2xl bg-white/20"
              animate={{ opacity: [0.2, 0.4, 0.2] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <motion.div
              className="absolute inset-0 rounded-2xl border-2 border-white/50"
              animate={{ opacity: [0, 0.5, 0], scale: [1, 1.1, 1.2] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          </>
        )}

        {/* Ícono */}
        <motion.div
          className="text-4xl"
          animate={unlocked ? { scale: [1, 1.2, 1] } : {}}
          transition={{
            duration: 0.6,
            repeat: unlocked ? Infinity : 0,
            repeatDelay: 2,
          }}
        >
          {icon}
        </motion.div>

        {/* Candado si está bloqueado */}
        {!unlocked && (
          <div className="absolute top-0 right-0 transform translate-x-1 -translate-y-1 bg-gray-800 rounded-full p-1">
            <span className="text-xs">🔒</span>
          </div>
        )}
      </div>

      {/* Tooltip */}
      {showTooltip && (
        <motion.div
          className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-3 px-3 py-2 bg-gray-900 dark:bg-gray-950 text-white rounded-lg text-xs font-semibold whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity shadow-xl"
          initial={{ opacity: 0, y: 10 }}
          whileHover={{ opacity: 1, y: 0 }}
        >
          <p>{title}</p>
          {description && (
            <p className="text-gray-300 text-xs mt-1">{description}</p>
          )}
          {unlockedDate && (
            <p className="text-gray-400 text-xs mt-1">
              {unlockedDate.toLocaleDateString('es-ES')}
            </p>
          )}
        </motion.div>
      )}
    </motion.div>
  );
}

/**
 * AchievementGrid - Mostrar múltiples logros en una cuadrícula
 */
export interface AchievementGridProps {
  /** Lista de logros */
  achievements: AchievementBadgeProps[];
  /** Número de columnas */
  columns?: number;
}

export function AchievementGrid({
  achievements,
  columns = 5,
}: AchievementGridProps) {
  return (
    <motion.div
      className={`grid gap-6`}
      style={{
        gridTemplateColumns: `repeat(auto-fill, minmax(120px, 1fr))`,
      }}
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
      {achievements.map((achievement, idx) => (
        <motion.div
          key={idx}
          variants={{
            hidden: { opacity: 0, scale: 0.8 },
            visible: { opacity: 1, scale: 1 },
          }}
        >
          <AchievementBadge {...achievement} />
        </motion.div>
      ))}
    </motion.div>
  );
}

/**
 * Logros predefinidos comunes
 */
export const COMMON_ACHIEVEMENTS = {
  FIRST_DAY: {
    title: 'Primer Paso',
    description: 'Completa tu primer hábito',
    icon: '🎯',
    rarity: 'common' as const,
  },
  WEEK_STREAK: {
    title: '7 Días Consecutivos',
    description: 'Completa un hábito 7 días seguidos',
    icon: '🔥',
    rarity: 'rare' as const,
  },
  MONTH_STREAK: {
    title: 'Un Mes Completo',
    description: 'Completa un hábito 30 días seguidos',
    icon: '🌟',
    rarity: 'epic' as const,
  },
  PERFECT_WEEK: {
    title: 'Semana Perfecta',
    description: 'Completa todos tus hábitos una semana entera',
    icon: '💯',
    rarity: 'rare' as const,
  },
  PERFECT_MONTH: {
    title: 'Mes Perfecto',
    description: 'Completa todos tus hábitos un mes completo',
    icon: '👑',
    rarity: 'legendary' as const,
  },
  TEN_HABITS: {
    title: 'Coleccionista de Hábitos',
    description: 'Crea 10 hábitos diferentes',
    icon: '📚',
    rarity: 'rare' as const,
  },
  EARLY_BIRD: {
    title: 'Madrugador',
    description: 'Completa un hábito antes de las 8am',
    icon: '🌅',
    rarity: 'rare' as const,
  },
  NIGHT_OWL: {
    title: 'Buho Nocturno',
    description: 'Completa un hábito después de las 10pm',
    icon: '🦉',
    rarity: 'rare' as const,
  },
  COMEBACK: {
    title: 'Gran Regreso',
    description: 'Vuelve a completar un hábito después de 7 días',
    icon: '💪',
    rarity: 'epic' as const,
  },
};
