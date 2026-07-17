/**
 * @file app/dashboard/habits/page.tsx
 * @description Página de gestión de hábitos (igual a tareas)
 */

'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ModulePage } from '@/components/ModulePage';
import { HabitCreateModal } from '@/components/habits/HabitCreateModal';
import { HabitCard } from '@/components/habits/HabitCard';
import { AIRecommendations } from '@/components/habits/AIRecommendations';
import { ContributionGraph } from '@/components/habits/ContributionGraph';
import { HabitStats } from '@/components/habits/HabitStats';
import { useHabitsSupabase } from '@/hooks/habits/useHabitsSupabase';
import { useHabitNotifications } from '@/hooks/habits/useHabitNotifications';
import { useAuth } from '@/hooks/useAuth';
import { Plus, Search, Filter, LayoutList, LayoutGrid } from 'lucide-react';
import type { Habit, HabitStatus } from '@/types/habit';

export default function HabitsPage() {
  const { user } = useAuth();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'analytics'>('grid');
  const [editingHabit, setEditingHabit] = useState<Habit | null>(null);

  const { habits, stats, isLoading, addHabit, updateHabit, deleteHabit, logHabit } = useHabitsSupabase();
  const { notifyHabitCompleted, notifyDailyProgress, notifyMissingHabits } = useHabitNotifications(user?.id);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.1,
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

  const handleCreateHabit = async (habitData: any) => {
    try {
      if (editingHabit) {
        await updateHabit(editingHabit.id, habitData);
        setEditingHabit(null);
      } else {
        const newHabit: Habit = {
          id: `habit-${Date.now()}`,
          userId: '',
          title: habitData.title,
          description: habitData.description,
          emoji: habitData.emoji || '🎯',
          color: habitData.color || '#f59e0b',
          category: habitData.category,
          status: 'active' as HabitStatus,
          difficulty: habitData.difficulty,
          energyRequired: habitData.energyRequired || 'medium',
          type: habitData.type || 'boolean',
          dailyGoal: habitData.dailyGoal,
          weeklyGoal: habitData.weeklyGoal,
          unit: habitData.unit,
          frequency: habitData.frequency,
          customDays: habitData.customDays,
          suggestedTime: habitData.suggestedTime,
          startDate: new Date(),
          targetDate: habitData.targetDate,
          currentStreak: 0,
          longestStreak: 0,
          totalCompleted: 0,
          completionRate: 0,
          reminderEnabled: habitData.reminderEnabled ?? true,
          reminderTime: habitData.reminderTime,
          xpReward: habitData.xpReward || 50,
          coinsReward: habitData.coinsReward || 25,
          lifeScoreImpact: habitData.lifeScoreImpact || 10,
          createdAt: new Date(),
          updatedAt: new Date(),
        };
        await addHabit(newHabit);
      }
      setIsModalOpen(false);
    } catch (err) {
      console.error('Error:', err);
    }
  };

  const handleCompleteHabit = async (habitId: string) => {
    try {
      // Obtener el hábito antes de completarlo (para racha anterior)
      const habit = habits.find((h) => h.id === habitId);
      const previousStreak = habit?.currentStreak || 0;

      // Completar el hábito
      await logHabit(habitId, true);

      // Disparar notificaciones automáticas
      if (habit) {
        // Notificar con la racha actualizada
        const updatedHabit = { ...habit, currentStreak: previousStreak + 1 };
        await notifyHabitCompleted(updatedHabit, previousStreak);

        // Notificar progreso diario
        const completedToday = habits.filter((h) => h.completionRate === 100);
        await notifyDailyProgress(completedToday, habits);
      }
    } catch (err) {
      console.error('Error:', err);
    }
  };

  const handleDeleteHabit = async (habitId: string) => {
    if (confirm('¿Estás seguro de que quieres eliminar este hábito?')) {
      try {
        await deleteHabit(habitId);
      } catch (err) {
        console.error('Error:', err);
      }
    }
  };

  const handleEditHabit = (habit: Habit) => {
    setEditingHabit(habit);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingHabit(null);
  };

  const filteredHabits = habits.filter((habit) => {
    const matchesSearch =
      habit.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      habit.description?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  });

  const activeHabits = filteredHabits.filter(h => h.status === 'active');

  return (
    <ModulePage
      title="Hábitos"
      description="Desarrolla hábitos positivos con IA, gamificación y análisis avanzado"
      icon="🎯"
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-6"
      >
        {/* KPI Cards */}
        <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* Hábitos Activos */}
          <motion.div
            whileHover={{ scale: 1.02, y: -4 }}
            className="bg-gradient-to-br from-emerald-500/15 to-teal-500/15 border-2 border-emerald-400/40 backdrop-blur-sm rounded-2xl p-6"
          >
            <h3 className="text-sm font-bold text-foreground uppercase tracking-wide mb-2">Activos</h3>
            <p className="text-4xl font-bold text-foreground">{stats.active || 0}</p>
            <p className="text-xs text-muted-foreground mt-2">Hábitos activos</p>
          </motion.div>

          {/* Racha Actual */}
          <motion.div
            whileHover={{ scale: 1.02, y: -4 }}
            className="bg-gradient-to-br from-orange-500/15 to-amber-500/15 border-2 border-orange-400/40 backdrop-blur-sm rounded-2xl p-6"
          >
            <h3 className="text-sm font-bold text-foreground uppercase tracking-wide mb-2">Racha</h3>
            <p className="text-4xl font-bold text-foreground">{stats.longestCurrentStreak || 0}</p>
            <p className="text-xs text-muted-foreground mt-2">Días consecutivos</p>
          </motion.div>

          {/* Completados Hoy */}
          <motion.div
            whileHover={{ scale: 1.02, y: -4 }}
            className="bg-gradient-to-br from-green-500/15 to-emerald-500/15 border-2 border-green-400/40 backdrop-blur-sm rounded-2xl p-6"
          >
            <h3 className="text-sm font-bold text-foreground uppercase tracking-wide mb-2">Hoy</h3>
            <p className="text-4xl font-bold text-foreground">0/{stats.active || 0}</p>
            <p className="text-xs text-muted-foreground mt-2">Completados hoy</p>
          </motion.div>

          {/* Salud */}
          <motion.div
            whileHover={{ scale: 1.02, y: -4 }}
            className="bg-gradient-to-br from-purple-500/15 to-pink-500/15 border-2 border-purple-400/40 backdrop-blur-sm rounded-2xl p-6"
          >
            <h3 className="text-sm font-bold text-foreground uppercase tracking-wide mb-2">Salud</h3>
            <p className="text-4xl font-bold text-foreground">{Math.round(stats.averageCompletion || 0)}%</p>
            <p className="text-xs text-muted-foreground mt-2">Salud general</p>
          </motion.div>
        </motion.div>

        {/* Búsqueda y controles */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between"
        >
          {/* Búsqueda */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Buscar hábitos..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-800/30 border border-border/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500/50 text-foreground placeholder-muted-foreground"
            />
          </div>

          {/* Botones de control */}
          <div className="flex gap-2">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 px-4 py-2 bg-slate-700/30 hover:bg-slate-700/50 border border-border/40 text-foreground rounded-lg transition-colors"
            >
              <Filter className="w-4 h-4" />
              Filtros
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-2 px-4 py-2 bg-emerald-500/30 hover:bg-emerald-500/40 border border-emerald-500/40 text-emerald-300 rounded-lg transition-colors"
            >
              <Plus className="w-4 h-4" />
              Nuevo Hábito
            </motion.button>
          </div>
        </motion.div>

        {/* Selector de vista */}
        <motion.div variants={itemVariants} className="flex gap-2 border-b border-border/20">
          {(['grid', 'analytics'] as const).map((mode) => {
            const labels = {
              grid: '📌 Cuadrícula',
              analytics: '📊 Analítica'
            };
            return (
            <motion.button
              key={mode}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setViewMode(mode)}
              className={`flex items-center gap-2 px-4 py-3 border-b-2 transition-colors ${
                viewMode === mode
                  ? 'border-emerald-500 text-emerald-400'
                  : 'border-transparent text-muted-foreground hover:text-foreground'
              }`}
            >
              {mode === 'grid' && <LayoutGrid className="w-4 h-4" />}
              {mode === 'analytics' && <LayoutList className="w-4 h-4" />}
              {labels[mode as keyof typeof labels]}
            </motion.button>
            );
          })}
        </motion.div>

        {/* Contenido principal */}
        <motion.div variants={itemVariants} className="space-y-4">
          {isLoading && (
            <div className="flex items-center justify-center py-12">
              <p className="text-muted-foreground">Cargando hábitos...</p>
            </div>
          )}

          {!isLoading && activeHabits.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-gradient-to-br from-slate-700/20 to-slate-600/20 border-2 border-dashed border-border/40 rounded-2xl p-12 text-center"
            >
              <div className="text-5xl mb-4">🎯</div>
              <h3 className="text-xl font-bold text-foreground mb-2">Sin hábitos</h3>
              <p className="text-muted-foreground mb-6">Crea tu primer hábito para empezar</p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsModalOpen(true)}
                className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-500/30 hover:bg-emerald-500/40 border border-emerald-500/40 text-emerald-300 rounded-lg transition-colors"
              >
                <Plus className="w-4 h-4" />
                Crear Hábito
              </motion.button>
            </motion.div>
          )}

          {!isLoading && activeHabits.length > 0 && (
            <AnimatePresence mode="wait">
              {viewMode === 'grid' && (
                <motion.div
                  key="grid"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
                >
                  {activeHabits.map((habit) => (
                    <motion.div
                      key={habit.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                    >
                      <HabitCard
                        habit={habit}
                        onComplete={() => handleCompleteHabit(habit.id)}
                        onEdit={() => handleEditHabit(habit)}
                        onDelete={() => handleDeleteHabit(habit.id)}
                      />
                    </motion.div>
                  ))}
                </motion.div>
              )}

              {viewMode === 'analytics' && (
                <motion.div key="analytics" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <HabitStats habits={activeHabits} showCategoryBreakdown={true} />
                </motion.div>
              )}
            </AnimatePresence>
          )}
        </motion.div>

        {/* Recomendaciones de IA */}
        {activeHabits.length > 0 && (
          <motion.div variants={itemVariants}>
            <AIRecommendations
              insights={{
                topCategory: activeHabits[0]?.category,
                peakProductivityTime: '09:00',
                decliningHabits: [],
                improvingHabits: [],
                motivationLevel: Math.round(stats.averageCompletion || 0),
                recommendations: [],
                habitHealth: Math.round(stats.averageCompletion || 0),
              }}
              onAction={() => {}}
            />
          </motion.div>
        )}
      </motion.div>

      {/* Modal de crear/editar hábito */}
      <HabitCreateModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSubmit={handleCreateHabit}
      />
    </ModulePage>
  );
}
