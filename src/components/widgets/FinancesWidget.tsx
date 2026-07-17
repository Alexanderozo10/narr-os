/**
 * @file FinancesWidget.tsx
 * @description Widget de finanzas con resumen de gastos.
 */

'use client';

import { DashboardCard } from '@/components/dashboard/DashboardCard';
import { MetricCard } from '@/components/dashboard/MetricCard';
import { DollarSign, TrendingUp, TrendingDown } from 'lucide-react';
import Link from 'next/link';

/**
 * FinancesWidget - Resumen financiero
 */
export function FinancesWidget() {
  return (
    <DashboardCard className="col-span-1 md:col-span-1">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-gray-900 dark:text-white">Finanzas</h3>
        <Link href="/dashboard/finance" className="text-xs text-primary-600 dark:text-primary-400 hover:underline">
          Detalle
        </Link>
      </div>

      <div className="space-y-4">
        <div>
          <div className="flex items-baseline justify-between mb-2">
            <p className="text-sm text-gray-600 dark:text-gray-400">Ingresos este mes</p>
            <p className="text-2xl font-bold text-green-600 dark:text-green-400">$4,290</p>
          </div>
          <div className="flex items-center gap-2 text-xs text-green-600 dark:text-green-400">
            <TrendingUp size={16} />
            <span>+12% vs mes anterior</span>
          </div>
        </div>

        <div className="h-px bg-gray-200 dark:bg-slate-700" />

        <div>
          <div className="flex items-baseline justify-between mb-2">
            <p className="text-sm text-gray-600 dark:text-gray-400">Gastos este mes</p>
            <p className="text-2xl font-bold text-red-600 dark:text-red-400">$1,825</p>
          </div>
          <div className="flex items-center gap-2 text-xs text-red-600 dark:text-red-400">
            <TrendingDown size={16} />
            <span>-3% vs mes anterior</span>
          </div>
        </div>

        <div className="h-px bg-gray-200 dark:bg-slate-700" />

        <div className="pt-2">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-600 dark:text-gray-400">Saldo neto</p>
            <p className="text-xl font-bold text-primary-600 dark:text-primary-400">$2,465</p>
          </div>
        </div>
      </div>
    </DashboardCard>
  );
}
