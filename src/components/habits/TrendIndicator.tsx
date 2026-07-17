/**
 * @file TrendIndicator.tsx
 * @description Indicador visual de tendencias de hábitos
 *
 * Muestra si un hábito está mejorando, es estable o está empeorando.
 */

'use client';

import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

export interface TrendIndicatorProps {
  /** Tendencia: mejorando, estable, empeorando */
  trend: 'improving' | 'stable' | 'declining';
  /** Porcentaje de cambio */
  percentChange?: number;
  /** Mostrar como compacto */
  compact?: boolean;
  /** Etiqueta descriptiva */
  label?: string;
}

const trendConfig = {
  improving: {
    icon: TrendingUp,
    color: 'text-green-600 dark:text-green-400',
    bg: 'bg-green-50 dark:bg-green-900/20',
    border: 'border-green-200 dark:border-green-800',
    text: 'Mejorando',
    emoji: '📈',
  },
  stable: {
    icon: Minus,
    color: 'text-blue-600 dark:text-blue-400',
    bg: 'bg-blue-50 dark:bg-blue-900/20',
    border: 'border-blue-200 dark:border-blue-800',
    text: 'Estable',
    emoji: '➡️',
  },
  declining: {
    icon: TrendingDown,
    color: 'text-red-600 dark:text-red-400',
    bg: 'bg-red-50 dark:bg-red-900/20',
    border: 'border-red-200 dark:border-red-800',
    text: 'Empeorando',
    emoji: '📉',
  },
};

/**
 * TrendIndicator - Indicador de tendencia
 *
 * @example
 * <TrendIndicator
 *   trend="improving"
 *   percentChange={15}
 *   label="Completitud este mes"
 * />
 */
export function TrendIndicator({
  trend,
  percentChange,
  compact = false,
  label,
}: TrendIndicatorProps) {
  const config = trendConfig[trend];
  const Icon = config.icon;

  if (compact) {
    return (
      <motion.div
        className={`inline-flex items-center gap-1 px-2 py-1 rounded-full ${config.bg} border ${config.border}`}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <span className="text-lg">{config.emoji}</span>
        <span className={`text-xs font-semibold ${config.color}`}>
          {config.text}
        </span>
      </motion.div>
    );
  }

  return (
    <motion.div
      className={`flex items-center gap-3 px-4 py-3 rounded-lg ${config.bg} border ${config.border}`}
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Ícono animado */}
      <motion.div
        animate={
          trend === 'improving'
            ? { y: [0, -4, 0] }
            : trend === 'declining'
              ? { y: [0, 4, 0] }
              : {}
        }
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        <Icon className={`${config.color} w-6 h-6`} />
      </motion.div>

      {/* Contenido */}
      <div className="flex-1">
        <p className={`font-semibold ${config.color}`}>{config.text}</p>
        {label && (
          <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
            {label}
          </p>
        )}
      </div>

      {/* Porcentaje de cambio */}
      {percentChange !== undefined && (
        <motion.div
          className={`text-right`}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
        >
          <p className={`text-lg font-bold ${config.color}`}>
            {percentChange > 0 ? '+' : ''}{percentChange}%
          </p>
          <p className="text-xs text-gray-600 dark:text-gray-400">
            vs período anterior
          </p>
        </motion.div>
      )}
    </motion.div>
  );
}

/**
 * TrendBadgeSimple - Badge simple de tendencia
 */
export interface TrendBadgeSimpleProps {
  trend: 'improving' | 'stable' | 'declining';
  size?: 'sm' | 'md' | 'lg';
}

export function TrendBadgeSimple({ trend, size = 'md' }: TrendBadgeSimpleProps) {
  const config = trendConfig[trend];

  const sizeClasses = {
    sm: 'text-xs px-2 py-1',
    md: 'text-sm px-3 py-1.5',
    lg: 'text-base px-4 py-2',
  };

  return (
    <motion.span
      className={`inline-flex items-center gap-1 ${sizeClasses[size]} rounded-full font-semibold ${config.bg} ${config.color} border ${config.border}`}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.05 }}
    >
      <span className={size === 'sm' ? 'text-xs' : 'text-sm'}>
        {config.emoji}
      </span>
      {config.text}
    </motion.span>
  );
}

/**
 * TrendTimeline - Línea de tiempo mostrando cambios de tendencia
 */
export interface TrendTimelineProps {
  trends: Array<{
    date: Date;
    trend: 'improving' | 'stable' | 'declining';
    label?: string;
  }>;
}

export function TrendTimeline({ trends }: TrendTimelineProps) {
  return (
    <motion.div
      className="flex items-center gap-2"
      initial="hidden"
      animate="visible"
      variants={{
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: {
            staggerChildren: 0.1,
          },
        },
      }}
    >
      {trends.map((item, idx) => {
        const config = trendConfig[item.trend];

        return (
          <motion.div
            key={idx}
            className="flex items-center"
            variants={{
              hidden: { opacity: 0, scale: 0.8 },
              visible: { opacity: 1, scale: 1 },
            }}
          >
            {/* Punto */}
            <motion.div
              className={`w-3 h-3 rounded-full ${config.bg} border-2 ${config.border}`}
              whileHover={{ scale: 1.5 }}
            />

            {/* Línea conector (excepto el último) */}
            {idx < trends.length - 1 && (
              <div className="w-6 h-0.5 bg-gray-300 dark:bg-gray-600" />
            )}
          </motion.div>
        );
      })}
    </motion.div>
  );
}
