/**
 * @file HabitCreateModal.tsx
 * @description Modal para crear y editar hábitos
 */

'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import {
  HabitCategory,
  HabitFrequency,
  HabitDifficulty,
  Habit,
} from '@/types/habit';
import { translateCategory, translateFrequency, translateDifficulty } from '@/utils/habitTranslations';

const HABIT_EMOJIS = ['🎯', '💪', '📚', '🧘', '🏃', '💻', '🎨', '🎵', '🌙', '☀️', '🥗', '💤'];
const HABIT_COLORS = [
  '#f59e0b', // amber
  '#ef4444', // red
  '#ec4899', // pink
  '#8b5cf6', // purple
  '#3b82f6', // blue
  '#06b6d4', // cyan
  '#10b981', // emerald
  '#84cc16', // lime
  '#f97316', // orange
];

export interface HabitCreateModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (habit: any) => void;
  initialHabit?: Habit;
}

export function HabitCreateModal({
  isOpen,
  onClose,
  onSubmit,
  initialHabit,
}: HabitCreateModalProps) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    emoji: '🎯',
    color: '#f59e0b',
    category: HabitCategory.PRODUCTIVITY,
    frequency: HabitFrequency.DAILY,
    difficulty: HabitDifficulty.MEDIUM,
    reminderEnabled: true,
    reminderTime: '08:00',
  });

  useEffect(() => {
    if (initialHabit) {
      setFormData({
        title: initialHabit.title,
        description: initialHabit.description || '',
        emoji: initialHabit.emoji || '🎯',
        color: initialHabit.color,
        category: initialHabit.category,
        frequency: initialHabit.frequency,
        difficulty: initialHabit.difficulty,
        reminderEnabled: initialHabit.reminderEnabled,
        reminderTime: initialHabit.reminderTime || '08:00',
      });
    } else {
      setFormData({
        title: '',
        description: '',
        emoji: '🎯',
        color: '#f59e0b',
        category: HabitCategory.PRODUCTIVITY,
        frequency: HabitFrequency.DAILY,
        difficulty: HabitDifficulty.MEDIUM,
        reminderEnabled: true,
        reminderTime: '08:00',
      });
    }
  }, [initialHabit, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim()) {
      alert('El nombre del hábito es obligatorio');
      return;
    }
    onSubmit(formData);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-black/50 z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="w-full max-w-md bg-white dark:bg-gray-900 rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto pointer-events-auto"
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              transition={{ duration: 0.2 }}
            >
              {/* Header */}
              <div className="sticky top-0 flex items-center justify-between border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 p-6 z-10">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  {initialHabit ? 'Editar Hábito' : 'Nuevo Hábito'}
                </h2>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={onClose}
                  className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                >
                  <X className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                </motion.button>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="p-6 space-y-6">
                {/* Nombre */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Nombre del Hábito *
                  </label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) =>
                      setFormData({ ...formData, title: e.target.value })
                    }
                    placeholder="Ej: Ejercicio diario"
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all"
                  />
                </div>

                {/* Descripción */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Descripción
                  </label>
                  <textarea
                    value={formData.description}
                    onChange={(e) =>
                      setFormData({ ...formData, description: e.target.value })
                    }
                    placeholder="Describe tu hábito..."
                    rows={3}
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all resize-none"
                  />
                </div>

                {/* Emoji y Color */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                      Emoji
                    </label>
                    <div className="grid grid-cols-6 gap-2">
                      {HABIT_EMOJIS.map((emoji) => (
                        <motion.button
                          key={emoji}
                          type="button"
                          onClick={() =>
                            setFormData({ ...formData, emoji })
                          }
                          className={`p-2 rounded-lg text-xl transition-all ${
                            formData.emoji === emoji
                              ? 'bg-amber-500 scale-110'
                              : 'bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600'
                          }`}
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          {emoji}
                        </motion.button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                      Color
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {HABIT_COLORS.map((color) => (
                        <motion.button
                          key={color}
                          type="button"
                          onClick={() =>
                            setFormData({ ...formData, color })
                          }
                          className={`p-3 rounded-lg transition-all ${
                            formData.color === color ? 'ring-2 ring-offset-2 dark:ring-offset-gray-900 scale-110' : ''
                          }`}
                          style={{
                            backgroundColor: color,
                            ringColor: color,
                          }}
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Categoría y Frecuencia */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                      Categoría
                    </label>
                    <select
                      value={formData.category}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          category: e.target.value as HabitCategory,
                        })
                      }
                      className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all"
                    >
                      {Object.values(HabitCategory).map((cat) => (
                        <option key={cat} value={cat}>
                          {translateCategory(cat)}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                      Frecuencia
                    </label>
                    <select
                      value={formData.frequency}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          frequency: e.target.value as HabitFrequency,
                        })
                      }
                      className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all"
                    >
                      {Object.values(HabitFrequency).map((freq) => (
                        <option key={freq} value={freq}>
                          {translateFrequency(freq)}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Dificultad */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Dificultad
                  </label>
                  <select
                    value={formData.difficulty}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        difficulty: e.target.value as HabitDifficulty,
                      })
                    }
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all"
                  >
                    {Object.values(HabitDifficulty).map((diff) => (
                      <option key={diff} value={diff}>
                        {translateDifficulty(diff)}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Recordatorio */}
                <div className="space-y-3">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.reminderEnabled}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          reminderEnabled: e.target.checked,
                        })
                      }
                      className="w-4 h-4 rounded border-gray-300 text-amber-600 focus:ring-amber-500"
                    />
                    <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                      Habilitar recordatorio
                    </span>
                  </label>

                  {formData.reminderEnabled && (
                    <input
                      type="time"
                      value={formData.reminderTime}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          reminderTime: e.target.value,
                        })
                      }
                      className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all"
                    />
                  )}
                </div>

                {/* Botones */}
                <div className="flex gap-3 pt-4">
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={onClose}
                    className="flex-1 px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 font-semibold hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                  >
                    Cancelar
                  </motion.button>
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex-1 px-4 py-2 rounded-lg bg-gradient-to-r from-amber-600 to-orange-600 text-white font-semibold hover:from-amber-700 hover:to-orange-700 transition-all"
                  >
                    {initialHabit ? 'Guardar Cambios' : 'Crear Hábito'}
                  </motion.button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
