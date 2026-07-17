'use client';

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/Card';

interface BudgetProgressChartProps {
  data: Array<{
    category: string;
    limit: number;
    spent: number;
    status: 'ok' | 'warning' | 'exceeded';
  }>;
}

export function BudgetProgressChart({ data }: BudgetProgressChartProps) {
  const getColor = (status: string) => {
    switch (status) {
      case 'ok': return '#10b981';
      case 'warning': return '#f59e0b';
      case 'exceeded': return '#ef4444';
      default: return '#3b82f6';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
    >
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          📊 Progreso de Presupuesto
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-gray-200 dark:stroke-slate-700" />
            <XAxis
              dataKey="category"
              className="text-gray-600 dark:text-gray-400"
              angle={-45}
              textAnchor="end"
              height={100}
            />
            <YAxis
              className="text-gray-600 dark:text-gray-400"
              formatter={(value) => `$${(value / 100).toFixed(0)}k`}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1f2937',
                border: 'none',
                borderRadius: '8px',
                color: '#fff'
              }}
              formatter={(value) => `$${(value as number).toLocaleString()}`}
            />
            <Legend />
            <Bar dataKey="limit" fill="#d1d5db" name="Presupuesto" radius={[8, 8, 0, 0]} />
            <Bar
              dataKey="spent"
              name="Gastado"
              radius={[8, 8, 0, 0]}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={getColor(entry.status)} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </Card>
    </motion.div>
  );
}
