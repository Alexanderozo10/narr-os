'use client';

import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { cn } from '@/lib/cn';

interface FinanceCardProps {
  label: string;
  value: string | number;
  icon?: string;
  color?: string;
  variation?: number; // Variación porcentual
  previousValue?: string | number;
  trend?: 'up' | 'down' | 'neutral';
  format?: 'currency' | 'percentage' | 'number';
  subtitle?: string;
  onClick?: () => void;
  isLoading?: boolean;
}

/**
 * FinanceCard Component
 * Tarjeta mejorada para mostrar métrica financiera
 * - Valor actual
 * - Variación respecto a período anterior
 * - Indicador de tendencia
 * - Diseño limpio y profesional
 */
export const FinanceCard = ({
  label,
  value,
  icon,
  color = '#3b82f6',
  variation,
  previousValue,
  trend,
  format = 'currency',
  subtitle,
  onClick,
  isLoading = false,
}: FinanceCardProps) => {
  const getTrendIcon = () => {
    if (!trend || trend === 'neutral') return null;
    return trend === 'up' ? (
      <TrendingUp size={16} className="text-green-600 dark:text-green-400" />
    ) : (
      <TrendingDown size={16} className="text-red-600 dark:text-red-400" />
    );
  };

  const getTrendColor = () => {
    if (!trend || trend === 'neutral') return 'text-gray-600 dark:text-gray-400';
    return trend === 'up'
      ? 'text-green-600 dark:text-green-400'
      : 'text-red-600 dark:text-red-400';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      onClick={onClick}
      className={cn(
        'rounded-lg border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-4 transition-all duration-200',
        onClick && 'cursor-pointer hover:shadow-md hover:border-gray-300 dark:hover:border-slate-600'
      )}
      role="article"
      aria-label={label}
    >
      {isLoading ? (
        <div className="space-y-3">
          <div className="h-4 w-24 animate-pulse rounded bg-gray-300 dark:bg-slate-700" />
          <div className="h-8 w-32 animate-pulse rounded bg-gray-300 dark:bg-slate-700" />
        </div>
      ) : (
        <>
          {/* Header: Icon + Label */}
          <div className="mb-2 flex items-start justify-between">
            <div>
              <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-1">
                {label}
              </p>
              {subtitle && (
                <p className="text-xs text-gray-500 dark:text-gray-500">{subtitle}</p>
              )}
            </div>
            {icon && <span className="text-2xl">{icon}</span>}
          </div>

          {/* Value */}
          <div className="mb-2">
            <p
              className="text-xl md:text-2xl font-bold"
              style={{ color }}
              suppressHydrationWarning
            >
              {value}
            </p>
          </div>

          {/* Variation + Trend */}
          {variation !== undefined && (
            <div className={cn('flex items-center gap-1.5 text-sm font-medium', getTrendColor())}>
              {getTrendIcon()}
              <span>
                {variation > 0 ? '+' : ''}{variation.toFixed(1)}%
              </span>
              {previousValue && (
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  vs {previousValue}
                </span>
              )}
            </div>
          )}
        </>
      )}
    </motion.div>
  );
};

export default FinanceCard;
