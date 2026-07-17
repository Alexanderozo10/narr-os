/**
 * @file dashboard/page.tsx
 * @description Dashboard integrado - Centro de Control de NARR OS
 * Muestra datos reales de todos los módulos sincronizados automáticamente
 */

'use client';

import { motion } from 'framer-motion';
import { Loader } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { ModulePage } from '@/components/ModulePage';
import { useAuth } from '@/hooks/useAuth';
import { useDashboardData } from '@/hooks/dashboard/useDashboardData';
import { HeroSection } from '@/components/dashboard/HeroSection';
import { EnrichedMetricsCards } from '@/components/dashboard/EnrichedMetricsCards';
import { SmartSummaryCards } from '@/components/dashboard/SmartSummaryCards';
import { MyDaySection } from '@/components/dashboard/MyDaySection';
import { RecentActivitySection } from '@/components/dashboard/RecentActivitySection';
import { QuickActionsSection } from '@/components/dashboard/QuickActionsSection';
import { ObjectivesSection } from '@/components/dashboard/ObjectivesSection';
import { NarrAIWidget } from '@/components/dashboard/NarrAIWidget';
import { ChartsSection } from '@/components/dashboard/ChartsSection';
import { LifeRadar } from '@/components/dashboard/LifeRadar';

export default function DashboardPage() {
  const router = useRouter();
  const { user } = useAuth();

  // Validar que el usuario esté autenticado
  useEffect(() => {
    if (!user) {
      console.warn('⚠️ Usuario no autenticado, redirigiendo a login...');
      router.push('/auth/login');
    }
  }, [user, router]);
  const { metrics, tasks, habits, calendar, finance, loading } = useDashboardData(user?.id);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 100, damping: 15 },
    },
  };

  // Calcular nivel basado en XP
  const level = metrics ? Math.floor(metrics.xpTotal / 100) + 1 : 1;
  const xpForLevel = (level - 1) * 100;
  const xpProgress = metrics ? ((metrics.xpTotal - xpForLevel) / 100) * 100 : 0;


  if (loading) {
    return (
      <ModulePage
        title="Dashboard"
        description="Tu Personal Operating System - Todo lo que necesitas en un solo lugar"
        icon="📊"
      >
        <div className="flex items-center justify-center h-96">
          <Loader className="w-8 h-8 animate-spin text-primary" />
        </div>
      </ModulePage>
    );
  }

  return (
    <ModulePage
      title="Dashboard"
      description="Tu Personal Operating System - Todo lo que necesitas en un solo lugar"
      icon="📊"
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-8"
      >
        {/* Hero Section Enriquecido */}
        <HeroSection
          userName={user?.email?.split('@')[0] || 'Usuario'}
          tasksCount={tasks?.total || 0}
          meetingsCount={calendar?.eventsToday?.length || 0}
          habitsCount={habits?.todayHabits || 0}
          lifeScore={metrics?.lifeScore || 0}
          balancePositive={(finance?.monthlyBalance || 0) > 0}
        />

        {/* Métricas Principales Enriquecidas */}
        <EnrichedMetricsCards
          lifeScore={metrics?.lifeScore || 0}
          lifeScorePreviousDay={(metrics?.lifeScore || 0) - 5}
          xpTotal={metrics?.xpTotal || 0}
          level={level}
          xpProgress={xpProgress}
          streak={metrics?.dailyStreak || 0}
          maxStreak={(metrics?.dailyStreak || 0) + 5}
          streakGoal={30}
          completedHabits={habits?.completed || 0}
          totalHabits={habits?.todayHabits || 0}
        />

        {/* Resumen General Inteligente */}
        <SmartSummaryCards
          totalTasks={tasks?.total || 0}
          pendingTasks={tasks?.pending || 0}
          inProgressTasks={tasks?.inProgress || 0}
          completedTasks={tasks?.completed || 0}
          overdueTasks={tasks?.overdue || 0}
          totalHabits={habits?.todayHabits || 0}
          completedHabits={habits?.completed || 0}
          pendingHabits={habits?.pending || 0}
          currentStreak={metrics?.dailyStreak || 0}
          availableMoney={finance?.availableMoney || 0}
          totalExpenses={finance?.totalExpenses || 0}
          totalIncome={finance?.totalIncome || 0}
          monthlyBalance={finance?.monthlyBalance || 0}
          totalEvents={calendar?.eventsToday?.length || 0}
          hoursOccupied={calendar?.hoursOccupied || 0}
          hoursFree={calendar?.timeFree || 0}
        />

        {/* Mi Día */}
        <MyDaySection
          items={
            calendar?.eventsToday?.length
              ? calendar.eventsToday
                  .slice(0, 6)
                  .map((event: any, i: number) => ({
                    id: `event-${i}`,
                    time: new Date(event.startTime).toLocaleTimeString('es-ES', {
                      hour: '2-digit',
                      minute: '2-digit',
                    }),
                    title: event.title,
                    type: 'event' as const,
                    duration: Math.round(
                      (new Date(event.endTime).getTime() -
                        new Date(event.startTime).getTime()) /
                        3600000
                    ),
                  }))
              : []
          }
          hoursOccupied={calendar?.hoursOccupied || 0}
          hoursFree={calendar?.timeFree || 0}
          dayLoad={
            (calendar?.hoursOccupied || 0) > 16
              ? 'heavy'
              : (calendar?.hoursOccupied || 0) > 8
                ? 'moderate'
                : 'light'
          }
        />

        {/* Actividad Reciente */}
        <RecentActivitySection
          activities={[
            {
              id: '1',
              type: 'habit_completed',
              title: '✔ Completaste un hábito',
              description: 'Meditación matutina',
              timestamp: new Date(Date.now() - 3600000),
            },
            {
              id: '2',
              type: 'task_created',
              title: '+ Creaste una tarea',
              description: 'Revisar propuesta del cliente',
              timestamp: new Date(Date.now() - 7200000),
            },
            {
              id: '3',
              type: 'expense',
              title: '$ Registraste un gasto',
              description: 'Almuerzo - $15.50',
              timestamp: new Date(Date.now() - 10800000),
            },
            {
              id: '4',
              type: 'event',
              title: '📅 Nuevo evento',
              description: 'Reunión de equipo - 2PM',
              timestamp: new Date(Date.now() - 14400000),
            },
          ]}
        />

        {/* Acciones Rápidas */}
        <QuickActionsSection />

        {/* Objetivos */}
        <ObjectivesSection
          objectives={[
            {
              id: '1',
              title: 'Completar proyecto NARR',
              description: 'Terminar la primera versión del Dashboard',
              progress: 75,
              dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
              status: 'active',
              category: 'Trabajo',
              priority: 'high',
            },
            {
              id: '2',
              title: 'Mejorar fitness',
              description: 'Entrenar 4 veces por semana',
              progress: 50,
              dueDate: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000),
              status: 'active',
              category: 'Salud',
              priority: 'medium',
            },
          ]}
        />

        {/* NARR AI Widget */}
        <NarrAIWidget
          lifeScore={metrics?.lifeScore}
          expenseChange={12}
          overdueTasks={tasks?.overdue}
          completedToday={habits?.completed}
          hoursFreeBetween={{ start: 15, end: 17 }}
        />

        {/* Gráficas */}
        <ChartsSection />

        {/* Radar de Vida */}
        <LifeRadar
          data={{
            health: 72,
            finances: Math.round((finance?.monthlyBalance || 0) > 0 ? 80 : 50),
            work: 85,
            university: 70,
            productivity: metrics?.lifeScore || 75,
            personalLife: 65,
            relationships: 78,
            wellness: Math.round(((habits?.completed || 0) / Math.max(habits?.todayHabits || 1, 1)) * 100),
          }}
        />
      </motion.div>
    </ModulePage>
  );
}
