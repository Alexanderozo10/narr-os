/**
 * @file MetricCard.tsx
 * @description Tarjeta para mostrar métricas numéricas con etiqueta.
 */

'use client';

import { ReactNode } from 'react';
import { DashboardCard } from './DashboardCard';
import { ArrowUp, ArrowDown } from 'lucide-react';

interface MetricCardProps {
  label: string;
  value: string | number;
  icon: ReactNode;
  trend?: 'up' | 'down' | null;
  trendValue?: string;
  color?: 'primary' | 'success' | 'warning' | 'error';
}

const colorStyles = {
  primary: 'text-primary-600 dark:text-primary-400',
  success: 'text-green-600 dark:text-green-400',
  warning: 'text-amber-600 dark:text-amber-400',
  error: 'text-red-600 dark:text-red-400',
};

/**
 * MetricCard - Muestra un valor de métrica con etiqueta e icono
 */
export function MetricCard({
  label,
  value,
  icon,
  trend,
  trendValue,
  color = 'primary',
}: MetricCardProps) {
  return (
    <DashboardCard>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{label}</p>
          <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">{value}</p>
          {trend && trendValue && (
            <div className={`flex items-center gap-1 mt-2 ${trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
              {trend === 'up' ? <ArrowUp size={16} /> : <ArrowDown size={16} />}
              <span className="text-sm font-medium">{trendValue}</span>
            </div>
          )}
        </div>
        <div className={`p-3 rounded-lg ${colorStyles[color]} bg-gray-100 dark:bg-gray-700`}>
          {icon}
        </div>
      </div>
    </DashboardCard>
  );
}
