/**
 * @file LifeScoreCard.tsx
 * @description Widget que muestra el Life Score del usuario.
 */

'use client';

import { DashboardCard } from '@/components/dashboard/DashboardCard';
import { MetricCard } from '@/components/dashboard/MetricCard';
import { Trophy } from 'lucide-react';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * LifeScoreCard - Muestra el Life Score en un gauge visual
 */
export function LifeScoreCard() {
  const [lifeScore] = useState(78);
  const percentage = (lifeScore / 100) * 100;

  return (
    <DashboardCard>
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-gray-900 dark:text-white">Life Score</h3>
        <Trophy className="text-amber-500" size={20} />
      </div>

      <div className="flex items-end gap-4">
        {/* Gauge circular */}
        <div className="relative w-24 h-24">
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
            {/* Fondo */}
            <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="6" className="text-gray-200 dark:text-slate-700" />
            {/* Progreso */}
            <motion.circle
              cx="50"
              cy="50"
              r="45"
              fill="none"
              stroke="currentColor"
              strokeWidth="6"
              strokeDasharray={`${2 * Math.PI * 45}`}
              strokeDashoffset={`${2 * Math.PI * 45 * (1 - percentage / 100)}`}
              strokeLinecap="round"
              className="text-amber-500 transition-all duration-1000"
              initial={{ strokeDashoffset: 2 * Math.PI * 45 }}
              animate={{ strokeDashoffset: 2 * Math.PI * 45 * (1 - percentage / 100) }}
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{lifeScore}</p>
              <p className="text-xs text-gray-600 dark:text-gray-400">/100</p>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="flex-1 space-y-2">
          <div>
            <p className="text-xs text-gray-600 dark:text-gray-400">Salud</p>
            <div className="w-full bg-gray-200 dark:bg-slate-700 rounded-full h-2">
              <div className="bg-green-500 h-2 rounded-full" style={{ width: '85%' }} />
            </div>
          </div>
          <div>
            <p className="text-xs text-gray-600 dark:text-gray-400">Productividad</p>
            <div className="w-full bg-gray-200 dark:bg-slate-700 rounded-full h-2">
              <div className="bg-blue-500 h-2 rounded-full" style={{ width: '72%' }} />
            </div>
          </div>
          <div>
            <p className="text-xs text-gray-600 dark:text-gray-400">Bienestar</p>
            <div className="w-full bg-gray-200 dark:bg-slate-700 rounded-full h-2">
              <div className="bg-purple-500 h-2 rounded-full" style={{ width: '78%' }} />
            </div>
          </div>
        </div>
      </div>
    </DashboardCard>
  );
}
