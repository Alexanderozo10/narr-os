/**
 * @file XPCard.tsx
 * @description Widget de XP y nivel del usuario.
 */

'use client';

import { DashboardCard } from '@/components/dashboard/DashboardCard';
import { Zap } from 'lucide-react';
import { useState } from 'react';

/**
 * XPCard - Muestra nivel y progreso de XP
 */
export function XPCard() {
  const [level] = useState(12);
  const [xp] = useState(3450);
  const [xpToNextLevel] = useState(5000);
  const xpPercentage = (xp / xpToNextLevel) * 100;

  return (
    <DashboardCard>
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-gray-900 dark:text-white">Nivel & XP</h3>
        <Zap className="text-yellow-500" size={20} />
      </div>

      <div className="space-y-4">
        <div className="flex items-center gap-4">
          <div className="text-center">
            <p className="text-3xl font-bold text-gray-900 dark:text-white">{level}</p>
            <p className="text-xs text-gray-600 dark:text-gray-400">Nivel</p>
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-gray-600 dark:text-gray-400">{xp.toLocaleString()} / {xpToNextLevel.toLocaleString()} XP</p>
            </div>
            <div className="w-full bg-gray-200 dark:bg-slate-700 rounded-full h-3 overflow-hidden">
              <div
                className="bg-gradient-to-r from-yellow-400 to-yellow-500 h-3 rounded-full transition-all duration-500"
                style={{ width: `${xpPercentage}%` }}
              />
            </div>
          </div>
        </div>

        <div className="text-xs text-gray-600 dark:text-gray-400">
          {Math.round(xpPercentage)}% para el siguiente nivel
        </div>
      </div>
    </DashboardCard>
  );
}
