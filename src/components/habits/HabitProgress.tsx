/**
 * @file HabitProgress.tsx
 * @description Adaptive progress widget that displays habit progress based on type
 *
 * This component automatically adapts its display based on the habit type:
 * - Boolean: Simple checkbox/completion indicator
 * - Counter: Progress bar with current/goal (e.g., 4/8 glasses)
 * - Time: Time duration display (e.g., 25/30 minutes)
 * - Distance: Distance progress (e.g., 3.5/5km)
 * - Quantity: Custom quantity with unit (e.g., 15/20 pages)
 */

'use client';

import { motion } from 'framer-motion';
import { Check, Clock, Zap } from 'lucide-react';
import { Habit, HabitType } from '@/types/habit';

export interface HabitProgressProps {
  /** The habit to display progress for */
  habit: Habit;
  /** Current logged value (used for counter-type habits) */
  currentValue?: number;
  /** Whether to show label */
  showLabel?: boolean;
  /** Size variant */
  size?: 'sm' | 'md' | 'lg';
}

/**
 * HabitProgress - displays progress widget adapted to habit type
 */
export function HabitProgress({
  habit,
  currentValue = 0,
  showLabel = true,
  size = 'md',
}: HabitProgressProps) {
  // Determine sizes based on variant
  const sizeClasses = {
    sm: {
      container: 'h-4',
      text: 'text-xs',
      icon: 'w-3 h-3',
    },
    md: {
      container: 'h-6',
      text: 'text-sm',
      icon: 'w-4 h-4',
    },
    lg: {
      container: 'h-8',
      text: 'text-base',
      icon: 'w-5 h-5',
    },
  };

  const sizes = sizeClasses[size];

  // Get goal value based on habit type
  const getGoal = () => {
    if (habit.type === HabitType.COUNTER) return habit.dailyGoal || 10;
    if (habit.type === HabitType.TIME) return habit.dailyGoal || 30; // minutes
    if (habit.type === HabitType.DISTANCE) return habit.dailyGoal || 5; // km
    if (habit.type === HabitType.QUANTITY) return habit.dailyGoal || 1;
    return 1;
  };

  const goal = getGoal();
  const percentage = Math.min((currentValue / goal) * 100, 100);
  const isCompleted = currentValue >= goal;

  // Progress color
  const getProgressColor = () => {
    if (isCompleted) return 'from-green-400 to-emerald-600';
    if (percentage >= 75) return 'from-blue-400 to-cyan-600';
    if (percentage >= 50) return 'from-yellow-400 to-amber-600';
    return 'from-orange-400 to-red-600';
  };

  // Render different displays based on habit type
  if (habit.type === HabitType.BOOLEAN) {
    return (
      <motion.div className="flex items-center gap-2">
        <motion.div
          whileHover={{ scale: 1.1 }}
          className={`relative ${sizes.container} aspect-square rounded-lg flex items-center justify-center transition-colors ${
            currentValue > 0
              ? 'bg-green-500 text-white'
              : 'bg-gray-200 dark:bg-gray-700'
          }`}
        >
          {currentValue > 0 && <Check className={sizes.icon} />}
        </motion.div>
        {showLabel && (
          <span className={`${sizes.text} font-semibold text-gray-700 dark:text-gray-300`}>
            {currentValue > 0 ? 'Completado' : 'Incompleto'}
          </span>
        )}
      </motion.div>
    );
  }

  if (habit.type === HabitType.TIME) {
    const hours = Math.floor(currentValue / 60);
    const minutes = currentValue % 60;
    const displayTime =
      hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`;

    return (
      <motion.div className="space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Clock className={`${sizes.icon} text-blue-500`} />
            {showLabel && (
              <span className={`${sizes.text} font-semibold text-gray-700 dark:text-gray-300`}>
                Tiempo
              </span>
            )}
          </div>
          <span className={`${sizes.text} font-bold text-gray-900 dark:text-white`}>
            {displayTime} / {habit.dailyGoal}m
          </span>
        </div>
        <div className={`w-full ${sizes.container} bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden`}>
          <motion.div
            className={`h-full bg-gradient-to-r ${getProgressColor()}`}
            initial={{ width: 0 }}
            animate={{ width: `${percentage}%` }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          />
        </div>
      </motion.div>
    );
  }

  if (habit.type === HabitType.DISTANCE) {
    return (
      <motion.div className="space-y-2">
        <div className="flex items-center justify-between">
          {showLabel && (
            <span className={`${sizes.text} font-semibold text-gray-700 dark:text-gray-300`}>
              Distancia
            </span>
          )}
          <span className={`${sizes.text} font-bold text-gray-900 dark:text-white`}>
            {currentValue.toFixed(1)} / {habit.dailyGoal || 5}km
          </span>
        </div>
        <div className={`w-full ${sizes.container} bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden`}>
          <motion.div
            className={`h-full bg-gradient-to-r ${getProgressColor()}`}
            initial={{ width: 0 }}
            animate={{ width: `${percentage}%` }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          />
        </div>
      </motion.div>
    );
  }

  // Counter and Quantity types
  return (
    <motion.div className="space-y-2">
      <div className="flex items-center justify-between">
        {showLabel && (
          <span className={`${sizes.text} font-semibold text-gray-700 dark:text-gray-300`}>
            {habit.type === HabitType.QUANTITY && habit.unit
              ? habit.unit
              : 'Cantidad'}
          </span>
        )}
        <span className={`${sizes.text} font-bold text-gray-900 dark:text-white`}>
          {currentValue} / {goal}
          {habit.unit && ` ${habit.unit}`}
        </span>
      </div>
      <div className={`w-full ${sizes.container} bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden`}>
        <motion.div
          className={`h-full bg-gradient-to-r ${getProgressColor()}`}
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        />
      </div>
    </motion.div>
  );
}
