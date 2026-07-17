'use client';

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/Card';

interface NetWorthChartProps {
  data: Array<{
    month: string;
    value: number;
  }>;
}

export function NetWorthChart({ data }: NetWorthChartProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          💎 Evolución del Patrimonio Neto
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-gray-200 dark:stroke-slate-700" />
            <XAxis
              dataKey="month"
              className="text-gray-600 dark:text-gray-400"
            />
            <YAxis
              className="text-gray-600 dark:text-gray-400"
              formatter={(value) => `$${(value / 1000).toFixed(0)}k`}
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
            <Line
              type="monotone"
              dataKey="value"
              stroke="#10b981"
              strokeWidth={3}
              dot={{ fill: '#10b981', r: 5 }}
              activeDot={{ r: 7 }}
              name="Patrimonio Neto"
            />
          </LineChart>
        </ResponsiveContainer>
      </Card>
    </motion.div>
  );
}
