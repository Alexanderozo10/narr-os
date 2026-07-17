/**
 * @file AIRecommendation.tsx
 * @description Widget de recomendación de IA.
 */

'use client';

import { DashboardCard } from '@/components/dashboard/DashboardCard';
import { Sparkles, ArrowRight } from 'lucide-react';
import Link from 'next/link';

/**
 * AIRecommendation - Recomendación personalizada de IA
 */
export function AIRecommendation() {
  return (
    <DashboardCard variant="glass" className="col-span-1 md:col-span-2">
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0">
          <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500">
            <Sparkles size={24} className="text-white" />
          </div>
        </div>

        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-gray-900 dark:text-white flex items-center gap-2">
            Recomendación de NARR IA
          </h3>
          <p className="text-sm text-gray-700 dark:text-gray-300 mt-2">
            Basándome en tu actividad, parece que tienes un patrón de productividad más alto por las mañanas. Te recomendaría programar tus tareas más importantes entre las 9 y las 11 AM.
          </p>

          <div className="mt-4 flex items-center gap-2 text-sm font-medium text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 cursor-pointer transition-colors">
            <span>Ver más recomendaciones</span>
            <ArrowRight size={16} />
          </div>
        </div>
      </div>
    </DashboardCard>
  );
}
