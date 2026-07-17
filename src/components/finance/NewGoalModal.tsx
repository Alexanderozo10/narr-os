'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { SavingGoal } from '@/types/finance';

interface NewGoalModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (goal: Omit<SavingGoal, 'id' | 'userId' | 'createdAt' | 'updatedAt'>) => void | Promise<void>;
  initialData?: any; // Para edición
}

const GOAL_EMOJIS = ['✈️', '🏠', '🚗', '💻', '📚', '💍', '🏖️', '🎓', '🏥', '🎮', '🛡️', '💰'];

const PRIORITIES = [
  { id: 'high', label: 'Alta', color: 'text-red-600' },
  { id: 'medium', label: 'Media', color: 'text-amber-600' },
  { id: 'low', label: 'Baja', color: 'text-green-600' },
];

export function NewGoalModal({ isOpen, onClose, onSubmit, initialData }: NewGoalModalProps) {
  const [formData, setFormData] = useState({
    title: '',
    targetAmount: '',
    currentAmount: '',
    targetDate: '',
    priority: 'high' as const,
    emoji: '✈️',
    description: '',
  });

  // ✅ Actualizar formulario cuando se abre para editar
  useEffect(() => {
    if (isOpen && initialData) {
      setFormData({
        title: initialData.title || '',
        targetAmount: initialData.targetAmount?.toString() || '',
        currentAmount: initialData.currentAmount?.toString() || '',
        targetDate: initialData.targetDate ? new Date(initialData.targetDate).toISOString().split('T')[0] : '',
        priority: initialData.priority || 'high',
        emoji: initialData.emoji || '✈️',
        description: initialData.description || '',
      });
    } else if (isOpen && !initialData) {
      // Limpiar si es crear nueva
      setFormData({
        title: '',
        targetAmount: '',
        currentAmount: '',
        targetDate: '',
        priority: 'high',
        emoji: '✈️',
        description: '',
      });
    }
  }, [isOpen, initialData]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title || !formData.targetAmount || !formData.targetDate) {
      alert('Completa los campos obligatorios');
      return;
    }

    try {
      await Promise.resolve(onSubmit({
        title: formData.title,
        targetAmount: parseFloat(formData.targetAmount),
        currentAmount: parseFloat(formData.currentAmount) || 0,
        targetDate: new Date(formData.targetDate),
        priority: formData.priority,
        emoji: formData.emoji,
        description: formData.description,
        status: 'active',
      }));

      setFormData({
        title: '',
        targetAmount: '',
        currentAmount: '',
        targetDate: '',
        priority: 'high',
        emoji: '✈️',
        description: '',
      });
      onClose();
    } catch (err) {
      console.error('❌ Error en handleSubmit:', err);
      // El error ya está siendo mostrado por el hook
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white dark:bg-slate-800 rounded-2xl max-w-lg w-full shadow-2xl max-h-[90vh] flex flex-col"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-cyan-600 to-blue-600 p-6 flex items-center justify-between rounded-t-2xl">
              <h2 className="text-2xl font-bold text-white">🎯 Nueva Meta</h2>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={onClose}
                className="text-white hover:bg-white/20 p-2 rounded-lg"
              >
                <X size={24} />
              </motion.button>
            </div>

            {/* Content */}
            <motion.form
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              onSubmit={handleSubmit}
              className="space-y-6 p-6 overflow-y-auto flex-1"
            >
              {/* Emoji Selector */}
              <div>
                <label className="block text-sm font-semibold mb-3 text-gray-900 dark:text-white">
                  Elige un emoji 🎨
                </label>
                <div className="grid grid-cols-6 gap-2">
                  {GOAL_EMOJIS.map((emoji) => (
                    <motion.button
                      key={emoji}
                      type="button"
                      whileHover={{ scale: 1.15 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setFormData({ ...formData, emoji })}
                      className={`text-3xl p-3 rounded-lg transition-all ${
                        formData.emoji === emoji
                          ? 'bg-blue-500 scale-110'
                          : 'bg-gray-200 dark:bg-slate-700 hover:bg-gray-300'
                      }`}
                    >
                      {emoji}
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Título */}
              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-900 dark:text-white">
                  Nombre de la Meta *
                </label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
                  placeholder="Ej: Vacaciones, Carro, Emergencia"
                />
              </div>

              {/* Descripción */}
              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-900 dark:text-white">
                  Descripción
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 resize-none"
                  rows={2}
                  placeholder="¿Por qué quieres lograr esta meta?"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                {/* Monto Meta */}
                <div>
                  <label className="block text-sm font-semibold mb-2 text-gray-900 dark:text-white">
                    Meta (Monto) *
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-3 text-blue-600">$</span>
                    <input
                      type="number"
                      step="0.01"
                      min="0"
                      required
                      value={formData.targetAmount}
                      onChange={(e) => setFormData({ ...formData, targetAmount: e.target.value })}
                      className="w-full pl-8 pr-4 py-3 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
                      placeholder="0.00"
                    />
                  </div>
                </div>

                {/* Monto Actual */}
                <div>
                  <label className="block text-sm font-semibold mb-2 text-gray-900 dark:text-white">
                    Ahorrado Actualmente
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-3 text-green-600">$</span>
                    <input
                      type="number"
                      step="0.01"
                      min="0"
                      value={formData.currentAmount}
                      onChange={(e) => setFormData({ ...formData, currentAmount: e.target.value })}
                      className="w-full pl-8 pr-4 py-3 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
                      placeholder="0.00"
                    />
                  </div>
                </div>
              </div>

              {/* Fecha Objetivo */}
              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-900 dark:text-white">
                  Fecha Objetivo *
                </label>
                <input
                  type="date"
                  required
                  value={formData.targetDate}
                  onChange={(e) => setFormData({ ...formData, targetDate: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Prioridad */}
              <div>
                <label className="block text-sm font-semibold mb-3 text-gray-900 dark:text-white">
                  Prioridad
                </label>
                <div className="flex gap-3">
                  {PRIORITIES.map((p) => (
                    <motion.button
                      key={p.id}
                      type="button"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setFormData({ ...formData, priority: p.id as any })}
                      className={`flex-1 py-3 rounded-lg font-semibold transition-all ${
                        formData.priority === p.id
                          ? `bg-blue-600 text-white`
                          : 'bg-gray-200 dark:bg-slate-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300'
                      }`}
                    >
                      {p.label}
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Botones */}
              <div className="flex gap-4 pt-6 border-t border-gray-200 dark:border-slate-700">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  type="button"
                  onClick={onClose}
                  className="flex-1 px-6 py-3 rounded-lg border border-gray-300 dark:border-slate-600 text-gray-900 dark:text-white font-semibold hover:bg-gray-100 dark:hover:bg-slate-700"
                >
                  Cancelar
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  type="submit"
                  className="flex-1 px-6 py-3 rounded-lg bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-semibold hover:from-cyan-700 hover:to-blue-700 shadow-lg"
                >
                  🎯 Crear Meta
                </motion.button>
              </div>
            </motion.form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
