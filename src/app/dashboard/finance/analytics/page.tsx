'use client';

import { motion } from 'framer-motion';
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import {
  NetWorthChart,
  IncomeVsExpensesChart,
  ExpenseByCategoryChart,
  AccountDistributionChart,
  BudgetProgressChart,
} from '@/components/finance';
import { ANIMATION } from '@/constants/theme';

// Dummy data
const NETWORTH_DATA = [
  { month: 'Ene', value: 12000 },
  { month: 'Feb', value: 12500 },
  { month: 'Mar', value: 11800 },
  { month: 'Abr', value: 13200 },
  { month: 'May', value: 13800 },
  { month: 'Jun', value: 14500 },
  { month: 'Jul', value: 15200 },
  { month: 'Ago', value: 15900 },
  { month: 'Sep', value: 16500 },
  { month: 'Oct', value: 17200 },
  { month: 'Nov', value: 18000 },
  { month: 'Dic', value: 18500 },
];

const INCOME_EXPENSES_DATA = [
  { month: 'Ene', income: 4000, expenses: 2500 },
  { month: 'Feb', income: 4200, expenses: 2700 },
  { month: 'Mar', income: 4000, expenses: 2900 },
  { month: 'Abr', income: 4500, expenses: 2600 },
  { month: 'May', income: 4300, expenses: 2800 },
  { month: 'Jun', income: 4600, expenses: 2700 },
  { month: 'Jul', income: 4400, expenses: 2500 },
];

const EXPENSE_CATEGORY_DATA = [
  { name: 'Comida', value: 450, color: '#ef4444' },
  { name: 'Transporte', value: 280, color: '#f97316' },
  { name: 'Entretenimiento', value: 200, color: '#f59e0b' },
  { name: 'Servicios', value: 320, color: '#84cc16' },
  { name: 'Salud', value: 150, color: '#22c55e' },
  { name: 'Otros', value: 195, color: '#3b82f6' },
];

const ACCOUNT_DISTRIBUTION_DATA = [
  { name: 'Cuenta Corriente', value: 8500, color: '#3b82f6' },
  { name: 'Caja de Ahorros', value: 7200, color: '#06b6d4' },
  { name: 'Inversiones', value: 15000, color: '#10b981' },
  { name: 'Efectivo', value: 2500, color: '#8b5cf6' },
];

const BUDGET_DATA = [
  { category: 'Comida', limit: 500, spent: 380, status: 'ok' as const },
  { category: 'Transporte', limit: 200, spent: 180, status: 'warning' as const },
  { category: 'Entretenimiento', limit: 150, spent: 135, status: 'warning' as const },
  { category: 'Servicios', limit: 400, spent: 420, status: 'exceeded' as const },
  { category: 'Salud', limit: 200, spent: 95, status: 'ok' as const },
];

export default function AnalyticsPage() {
  return (
    <ProtectedRoute>
      <DashboardLayout>
        <motion.div
          className="space-y-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="max-w-7xl mx-auto space-y-8">

            {/* Banner */}
            <motion.div
              className="bg-gradient-to-br from-violet-600 via-purple-500 to-pink-600 rounded-2xl p-8 md:p-12 shadow-xl"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              whileHover={{ scale: 1.02 }}
            >
              <h1 className="text-4xl md:text-5xl font-bold mb-2 text-white drop-shadow-lg">
                📊 Análisis Financiero
              </h1>
              <p className="text-lg text-slate-100 drop-shadow-md">
                Visualiza tus datos financieros con gráficos interactivos
              </p>
            </motion.div>

            {/* Charts Grid */}
            <motion.div
              className="grid grid-cols-1 lg:grid-cols-2 gap-8"
              initial="hidden"
              animate="visible"
              variants={ANIMATION.staggerContainer}
            >
              {/* Row 1 */}
              <motion.div variants={ANIMATION.staggerItem}>
                <NetWorthChart data={NETWORTH_DATA} />
              </motion.div>

              <motion.div variants={ANIMATION.staggerItem}>
                <IncomeVsExpensesChart data={INCOME_EXPENSES_DATA} />
              </motion.div>

              {/* Row 2 */}
              <motion.div variants={ANIMATION.staggerItem}>
                <ExpenseByCategoryChart data={EXPENSE_CATEGORY_DATA} />
              </motion.div>

              <motion.div variants={ANIMATION.staggerItem}>
                <AccountDistributionChart data={ACCOUNT_DISTRIBUTION_DATA} />
              </motion.div>

              {/* Row 3 - Full width */}
              <motion.div variants={ANIMATION.staggerItem} className="lg:col-span-2">
                <BudgetProgressChart data={BUDGET_DATA} />
              </motion.div>
            </motion.div>

          </div>
        </motion.div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
