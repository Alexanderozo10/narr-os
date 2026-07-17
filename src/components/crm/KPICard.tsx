/**
 * @file KPICard.tsx
 * @description KPI Card component for CRM metrics
 */

'use client';

import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { Card } from '@/components/ui/Card';

interface KPICardProps {
  icon: React.ReactNode;
  title: string;
  value: number | string;
  trend?: {
    value: number;
    direction: 'up' | 'down';
  };
  color?: 'primary' | 'success' | 'warning' | 'error' | 'info';
  format?: (value: number) => string;
}

const colorClasses = {
  primary: 'from-blue-500/10 to-blue-600/10 border-blue-500/20',
  success: 'from-emerald-500/10 to-emerald-600/10 border-emerald-500/20',
  warning: 'from-amber-500/10 to-amber-600/10 border-amber-500/20',
  error: 'from-red-500/10 to-red-600/10 border-red-500/20',
  info: 'from-cyan-500/10 to-cyan-600/10 border-cyan-500/20',
};

const iconColorClasses = {
  primary: 'text-blue-500',
  success: 'text-emerald-500',
  warning: 'text-amber-500',
  error: 'text-red-500',
  info: 'text-cyan-500',
};

const trendColorClasses = {
  up: 'text-emerald-500',
  down: 'text-red-500',
};

export function KPICard({
  icon,
  title,
  value,
  trend,
  color = 'primary',
  format,
}: KPICardProps) {
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 100, damping: 15 },
    },
  };

  const formattedValue =
    typeof value === 'number' && format ? format(value) : String(value);

  return (
    <motion.div variants={itemVariants}>
      <Card className={`bg-gradient-to-br ${colorClasses[color]} p-6 hover:shadow-lg transition-shadow`}>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className={`w-10 h-10 rounded-lg bg-gradient-to-br from-slate-400/20 to-slate-500/20 flex items-center justify-center ${iconColorClasses[color]} mb-3`}>
              {icon}
            </div>
            <p className="text-sm font-medium text-slate-600 dark:text-slate-300 mb-2">
              {title}
            </p>
            <div className="flex items-baseline gap-2">
              <p className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                {formattedValue}
              </p>
              {trend && (
                <div className={`flex items-center gap-1 text-sm font-medium ${trendColorClasses[trend.direction]}`}>
                  {trend.direction === 'up' ? (
                    <TrendingUp className="w-4 h-4" />
                  ) : (
                    <TrendingDown className="w-4 h-4" />
                  )}
                  <span>{Math.abs(trend.value)}%</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
