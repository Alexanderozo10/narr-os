/**
 * @file WelcomeCard.tsx
 * @description Widget de bienvenida personalizado.
 */

'use client';

import { DashboardCard } from '@/components/dashboard/DashboardCard';
import { useAuth } from '@/hooks/useAuth';
import { Sparkles } from 'lucide-react';

/**
 * WelcomeCard - Tarjeta de bienvenida personalizada con el nombre del usuario
 */
export function WelcomeCard() {
  const { user } = useAuth();

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Buenos días';
    if (hour < 18) return 'Buenas tardes';
    return 'Buenas noches';
  };

  return (
    <DashboardCard variant="gradient" className="col-span-1 md:col-span-2">
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              {getGreeting()}, {user?.email?.split('@')[0] || 'Usuario'}
            </h1>
            <Sparkles className="text-primary-500" size={28} />
          </div>
          <p className="text-gray-700 dark:text-gray-300 mt-2">
            Bienvenido de vuelta a NARR OS. Vamos a ser productivo hoy.
          </p>
        </div>
      </div>
    </DashboardCard>
  );
}
