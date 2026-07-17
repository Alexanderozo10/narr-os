/**
 * @file CreateHabitForm.tsx
 * @description Formulario para crear nuevos hábitos
 * Campos: nombre, descripción, frecuencia, categoría, emoji, color, XP
 */

'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { X, Save } from 'lucide-react';

interface CreateHabitFormProps {
  onSubmit: (data: {
    title: string;
    description?: string;
    frequency: 'daily' | 'weekly' | 'monthly';
    category: string;
    emoji: string;
    color: string;
    xp: number;
    active: boolean;
  }) => Promise<void>;
  onClose: () => void;
  isLoading?: boolean;
}

const EMOJI_OPTIONS = [
  '🏃',
  '📚',
  '🧘',
  '💪',
  '🍎',
  '💧',
  '🛏️',
  '📝',
  '🧠',
  '🎯',
  '🚀',
  '⏰',
  '🎨',
  '🎵',
  '🏋️',
  '🚴',
];

const COLOR_OPTIONS = [
  { name: 'Red', value: '#ef4444', bg: 'bg-red-500' },
  { name: 'Orange', value: '#f97316', bg: 'bg-orange-500' },
  { name: 'Yellow', value: '#eab308', bg: 'bg-yellow-500' },
  { name: 'Green', value: '#22c55e', bg: 'bg-green-500' },
  { name: 'Blue', value: '#3b82f6', bg: 'bg-blue-500' },
  { name: 'Purple', value: '#a855f7', bg: 'bg-purple-500' },
  { name: 'Pink', value: '#ec4899', bg: 'bg-pink-500' },
  { name: 'Cyan', value: '#06b6d4', bg: 'bg-cyan-500' },
];

const CATEGORY_OPTIONS = [
  '💪 Salud',
  '📚 Educación',
  '💼 Trabajo',
  '🏠 Hogar',
  '🧠 Bienestar',
  '💰 Finanzas',
  '🎯 Productividad',
  '🎨 Creatividad',
];

const FREQUENCY_OPTIONS = [
  { value: 'daily', label: 'Diariamente' },
  { value: 'weekly', label: 'Semanalmente' },
  { value: 'monthly', label: 'Mensualmente' },
];

export function CreateHabitForm({ onSubmit, onClose, isLoading = false }: CreateHabitFormProps) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    frequency: 'daily' as const,
    category: '💪 Salud',
    emoji: '🏃',
    color: '#3b82f6',
    xp: 10,
    active: true,
  });

  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Validar
    if (!formData.title.trim()) {
      setError('El nombre del hábito es requerido');
      return;
    }

    try {
      await onSubmit(formData);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al crear el hábito');
    }
  };

  const containerVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { type: 'spring', stiffness: 100, damping: 15 },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <motion.div
        className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 flex items-center justify-between p-6 border-b border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800">
          <h2 className="text-xl font-bold text-foreground">Nuevo Hábito</h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Título */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">
              Nombre del Hábito *
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="ej: Meditación matutina"
              className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-foreground focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Descripción */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">
              Descripción (Opcional)
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Detalles sobre tu hábito..."
              rows={3}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-foreground focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            />
          </div>

          {/* Emoji */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">Emoji</label>
            <div className="grid grid-cols-8 gap-2">
              {EMOJI_OPTIONS.map((emoji) => (
                <button
                  key={emoji}
                  type="button"
                  onClick={() => setFormData({ ...formData, emoji })}
                  className={`text-2xl p-2 rounded-lg transition ${
                    formData.emoji === emoji
                      ? 'bg-blue-500/20 border-2 border-blue-500'
                      : 'hover:bg-slate-100 dark:hover:bg-slate-700'
                  }`}
                >
                  {emoji}
                </button>
              ))}
            </div>
          </div>

          {/* Color */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">Color</label>
            <div className="grid grid-cols-4 gap-2">
              {COLOR_OPTIONS.map((color) => (
                <button
                  key={color.value}
                  type="button"
                  onClick={() => setFormData({ ...formData, color: color.value })}
                  className={`h-10 rounded-lg transition ${color.bg} ${
                    formData.color === color.value
                      ? 'ring-2 ring-offset-2 ring-slate-400'
                      : 'opacity-70 hover:opacity-100'
                  }`}
                  title={color.name}
                />
              ))}
            </div>
          </div>

          {/* Categoría */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">Categoría</label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-foreground focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {CATEGORY_OPTIONS.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Frecuencia */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">Frecuencia</label>
            <div className="grid grid-cols-3 gap-2">
              {FREQUENCY_OPTIONS.map((freq) => (
                <button
                  key={freq.value}
                  type="button"
                  onClick={() => setFormData({ ...formData, frequency: freq.value as any })}
                  className={`px-3 py-2 rounded-lg transition font-semibold text-sm ${
                    formData.frequency === freq.value
                      ? 'bg-blue-500 text-white'
                      : 'bg-slate-100 dark:bg-slate-700 text-foreground hover:bg-slate-200 dark:hover:bg-slate-600'
                  }`}
                >
                  {freq.label}
                </button>
              ))}
            </div>
          </div>

          {/* XP */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">
              XP por Completación: {formData.xp}
            </label>
            <input
              type="range"
              min="5"
              max="50"
              step="5"
              value={formData.xp}
              onChange={(e) => setFormData({ ...formData, xp: parseInt(e.target.value) })}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-muted-foreground mt-1">
              <span>5 XP</span>
              <span>50 XP</span>
            </div>
          </div>

          {/* Error */}
          {error && (
            <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-3">
              <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
            </div>
          )}

          {/* Botones */}
          <div className="flex gap-3 pt-4 border-t border-slate-200 dark:border-slate-700">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 text-foreground hover:bg-slate-50 dark:hover:bg-slate-700 transition font-semibold"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="flex-1 px-4 py-2 rounded-lg bg-blue-500 text-white hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition font-semibold flex items-center justify-center gap-2"
            >
              <Save className="w-4 h-4" />
              {isLoading ? 'Creando...' : 'Crear'}
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
}
