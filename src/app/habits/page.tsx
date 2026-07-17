'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { habitsApi } from '@/lib/api';
import type { Habit } from '@/types';
import { Card } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/EmptyState';
import { Skeleton } from '@/components/ui/Skeleton';
import { Badge } from '@/components/ui/Badge';
import { ANIMATION } from '@/constants/theme';

export default function HabitsPage() {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadHabits = async () => {
      const { data } = await habitsApi.list();
      if (data) setHabits(data);
      setIsLoading(false);
    };
    loadHabits();
  }, []);

  return (
    <DashboardLayout>
      <motion.div
        className="space-y-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >

        {/* Header */}
        <motion.div
          className="bg-gradient-to-r from-warning-600 to-warning-500 rounded-2xl p-8 md:p-12 text-white shadow-xl"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-2">🎯 Mis Hábitos</h1>
          <p className="text-lg text-white/90">
            {habits.length} hábito{habits.length !== 1 ? 's' : ''}
          </p>
        </motion.div>

        {/* Habits Grid */}
        {isLoading ? (
          <motion.div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(3)].map((_, i) => (
              <div key={i}>
                <Skeleton variant="rectangular" className="w-full h-40" />
              </div>
            ))}
          </motion.div>
        ) : habits.length === 0 ? (
          <EmptyState
            icon="📝"
            title="Sin hábitos creados"
            description="Crea tu primer hábito para comenzar a darle forma a tu vida"
          />
        ) : (
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            initial="hidden"
            animate="visible"
            variants={ANIMATION.staggerContainer}
          >
            {habits.map((habit, idx) => (
              <motion.div key={habit.id} variants={ANIMATION.staggerItem}>
                <div style={{ borderLeftColor: habit.color || '#f59e0b' }}>
                  <Card
                    className="p-6 hover:shadow-lg h-full border-l-4"
                    hover
                    animated
                    delay={idx * 0.1}
                  >
                  <div className="space-y-4">
                    <div className="flex items-start justify-between">
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white flex-1">
                        {habit.name}
                      </h3>
                      {habit.is_active && (
                        <span className="text-2xl" role="img" aria-label="active">
                          ✨
                        </span>
                      )}
                    </div>

                    <Badge variant="primary" size="md">
                      📅 {habit.frequency || 'Daily'}
                    </Badge>

                    {habit.description && (
                      <p className="text-sm text-slate-600 dark:text-slate-400 pt-3 border-t border-slate-200 dark:border-slate-700">
                        {habit.description}
                      </p>
                    )}
                  </div>
                  </Card>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </motion.div>
    </DashboardLayout>
  );
}
