'use client';

import { motion } from 'framer-motion';
import { Card } from '@/components/ui/Card';
import { LucideIcon } from 'lucide-react';
import { useEffect, useState } from 'react';

interface StatCardProps {
  label: string;
  value: number | string;
  icon?: LucideIcon;
  color?: 'blue' | 'green' | 'red' | 'purple' | 'orange' | 'cyan';
  format?: 'currency' | 'number' | 'percentage' | 'text';
  trend?: 'up' | 'down' | 'neutral';
  trendPercent?: number;
}

const colorConfig = {
  blue: 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950',
  green: 'text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-950',
  red: 'text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950',
  purple: 'text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-950',
  orange: 'text-orange-600 dark:text-orange-400 bg-orange-50 dark:bg-orange-950',
  cyan: 'text-cyan-600 dark:text-cyan-400 bg-cyan-50 dark:bg-cyan-950',
};

const trendConfig = {
  up: { icon: '📈', color: 'text-green-600 dark:text-green-400' },
  down: { icon: '📉', color: 'text-red-600 dark:text-red-400' },
  neutral: { icon: '➡️', color: 'text-gray-600 dark:text-gray-400' },
};

export function StatCard({
  label,
  value,
  icon: Icon,
  color = 'blue',
  format = 'text',
  trend,
  trendPercent,
}: StatCardProps) {
  const [displayValue, setDisplayValue] = useState<number | string>(value);

  useEffect(() => {
    if (format === 'currency' || format === 'number' || format === 'percentage') {
      const numValue = typeof value === 'string' ? parseFloat(value) : value;
      let current = 0;
      const target = numValue;
      const increment = target / 30;

      const interval = setInterval(() => {
        current += increment;
        if (current >= target) {
          setDisplayValue(target);
          clearInterval(interval);
        } else {
          setDisplayValue(Math.floor(current));
        }
      }, 30);

      return () => clearInterval(interval);
    }
  }, [value, format]);

  const formattedValue = () => {
    if (format === 'currency') {
      return `$${displayValue.toLocaleString()}`;
    }
    if (format === 'percentage') {
      return `${displayValue}%`;
    }
    if (format === 'number') {
      return displayValue.toLocaleString();
    }
    return displayValue;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ translateY: -5, boxShadow: '0 10px 25px rgba(0,0,0,0.1)' }}
      transition={{ duration: 0.3 }}
    >
      <Card className={`p-6 border-0 ${colorConfig[color]}`}>
        <div className="flex items-start justify-between mb-3">
          <p className="text-sm font-semibold text-gray-600 dark:text-gray-400">
            {label}
          </p>
          {Icon && <Icon size={20} className="opacity-60" />}
        </div>
        <div className="flex items-end justify-between">
          <p className="text-3xl font-bold">{formattedValue()}</p>
          {trend && trendPercent !== undefined && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className={`text-sm font-semibold flex items-center gap-1 ${trendConfig[trend].color}`}
            >
              <span>{trendConfig[trend].icon}</span>
              <span>{trendPercent}%</span>
            </motion.div>
          )}
        </div>
      </Card>
    </motion.div>
  );
}
