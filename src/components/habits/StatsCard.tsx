/**
 * @file StatsCard.tsx
 * @description Tarjeta de estadística animada con indicadores visuales
 *
 * Componente versátil para mostrar métricas de hábitos con animaciones fluidas.
 */

'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';
import { Card } from '@/components/ui/Card';

export interface StatsCardProps {
  /** Valor de la métrica */
  value: string | number;
  /** Etiqueta de la métrica */
  label: string;
  /** Ícono a mostrar */
  icon?: LucideIcon;
  /** Color del ícono y valor */
  color?: 'blue' | 'green' | 'amber' | 'red' | 'purple' | 'pink';
  /** Valor anterior para mostrar cambio */
  previousValue?: number;
  /** Porcentaje de cambio */
  changePercent?: number;
  /** Descripción adicional */
  description?: string;
  /** Número sin cambios */
  animated?: boolean;
  /** Tamaño del card */
  size?: 'sm' | 'md' | 'lg';
}

const colorMap = {
  blue: {
    bg: 'bg-blue-50 dark:bg-blue-900/20',
    text: 'text-blue-600 dark:text-blue-400',
    icon: 'text-blue-600',
    border: 'border-blue-200 dark:border-blue-800',
  },
  green: {
    bg: 'bg-green-50 dark:bg-green-900/20',
    text: 'text-green-600 dark:text-green-400',
    icon: 'text-green-600',
    border: 'border-green-200 dark:border-green-800',
  },
  amber: {
    bg: 'bg-amber-50 dark:bg-amber-900/20',
    text: 'text-amber-600 dark:text-amber-400',
    icon: 'text-amber-600',
    border: 'border-amber-200 dark:border-amber-800',
  },
  red: {
    bg: 'bg-red-50 dark:bg-red-900/20',
    text: 'text-red-600 dark:text-red-400',
    icon: 'text-red-600',
    border: 'border-red-200 dark:border-red-800',
  },
  purple: {
    bg: 'bg-purple-50 dark:bg-purple-900/20',
    text: 'text-purple-600 dark:text-purple-400',
    icon: 'text-purple-600',
    border: 'border-purple-200 dark:border-purple-800',
  },
  pink: {
    bg: 'bg-pink-50 dark:bg-pink-900/20',
    text: 'text-pink-600 dark:text-pink-400',
    icon: 'text-pink-600',
    border: 'border-pink-200 dark:border-pink-800',
  },
};

/**
 * StatsCard - Tarjeta de estadística animada
 *
 * @example
 * <StatsCard
 *   value={42}
 *   label="Hábitos Activos"
 *   icon={Zap}
 *   color="blue"
 *   changePercent={15}
 * />
 */
export function StatsCard({
  value,
  label,
  icon: Icon,
  color = 'blue',
  previousValue,
  changePercent,
  description,
  animated = true,
  size = 'md',
}: StatsCardProps) {
  const [displayValue, setDisplayValue] = useState(0);
  const colorScheme = colorMap[color];

  const sizeClasses = {
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
  };

  // Animar el número si es necesario
  useEffect(() => {
    if (!animated || typeof value !== 'number') {
      setDisplayValue(typeof value === 'number' ? value : 0);
      return;
    }

    let current = 0;
    const target = value;
    const increment = target / 60; // 60 frames

    const interval = setInterval(() => {
      current += increment;
      if (current >= target) {
        setDisplayValue(target);
        clearInterval(interval);
      } else {
        setDisplayValue(Math.round(current));
      }
    }, 1000 / 60);

    return () => clearInterval(interval);
  }, [value, animated]);

  const isPositive = changePercent && changePercent > 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
    >
      <Card className={`${sizeClasses[size]} ${colorScheme.bg} border-2 ${colorScheme.border}`}>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            {/* Valor */}
            <motion.div
              className={`text-${size === 'sm' ? '2xl' : size === 'md' ? '3xl' : '4xl'} font-bold ${colorScheme.text} mb-2`}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
            >
              {typeof value === 'number' ? displayValue : value}
            </motion.div>

            {/* Etiqueta */}
            <p className="text-sm font-semibold text-gray-700 dark:text-gray-300">
              {label}
            </p>

            {/* Cambio porcentual */}
            {changePercent !== undefined && (
              <motion.div
                className={`mt-2 inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold ${
                  isPositive
                    ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'
                    : 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400'
                }`}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
              >
                <span>{isPositive ? '↑' : '↓'}</span>
                <span>{Math.abs(changePercent)}%</span>
              </motion.div>
            )}

            {/* Descripción */}
            {description && (
              <p className="text-xs text-gray-600 dark:text-gray-400 mt-3">
                {description}
              </p>
            )}
          </div>

          {/* Ícono */}
          {Icon && (
            <motion.div
              className={`${colorScheme.icon} opacity-20`}
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            >
              <Icon size={size === 'sm' ? 32 : size === 'md' ? 48 : 64} />
            </motion.div>
          )}
        </div>
      </Card>
    </motion.div>
  );
}
