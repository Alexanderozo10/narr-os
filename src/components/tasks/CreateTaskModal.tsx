'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Zap, Settings2 } from 'lucide-react';
import type { Task, TaskType, TaskPriority } from '@/types';

type FormMode = 'quick' | 'standard' | 'advanced';

interface CreateTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (task: any) => Promise<void>;
  isLoading?: boolean;
  initialData?: Partial<Task>;
}

const taskTypes = [
  { value: 'task', label: 'Tarea', emoji: '✓' },
  { value: 'project', label: 'Proyecto', emoji: '📁' },
  { value: 'objective', label: 'Objetivo', emoji: '🎯' },
  { value: 'event', label: 'Evento', emoji: '📅' },
  { value: 'meeting', label: 'Reunión', emoji: '👥' },
];

const priorities = [
  { value: 'critical', label: 'Crítica', emoji: '🔴' },
  { value: 'high', label: 'Alta', emoji: '🟠' },
  { value: 'medium', label: 'Media', emoji: '🟡' },
  { value: 'low', label: 'Baja', emoji: '🟢' },
  { value: 'someday', label: 'Someday', emoji: '⚪' },
];

const categories = [
  { value: 'personal', label: 'Personal' },
  { value: 'work', label: 'Trabajo' },
  { value: 'university', label: 'Universidad' },
  { value: 'finance', label: 'Finanzas' },
  { value: 'health', label: 'Salud' },
  { value: 'project', label: 'Proyecto' },
];

const energyLevels = [
  { value: 'low', label: 'Baja', emoji: '😴' },
  { value: 'medium', label: 'Media', emoji: '😐' },
  { value: 'high', label: 'Alta', emoji: '⚡' },
];

const statuses = [
  { value: 'idea', label: 'Idea', emoji: '💡' },
  { value: 'pending', label: 'Pendiente', emoji: '⏳' },
  { value: 'in_progress', label: 'En Progreso', emoji: '🔄' },
  { value: 'waiting', label: 'Esperando', emoji: '⏸️' },
  { value: 'blocked', label: 'Bloqueada', emoji: '🚫' },
  { value: 'completed', label: 'Completada', emoji: '✅' },
];

const difficulties = [
  { value: 'very_easy', label: 'Muy Fácil', emoji: '😀' },
  { value: 'easy', label: 'Fácil', emoji: '🙂' },
  { value: 'medium', label: 'Media', emoji: '😐' },
  { value: 'hard', label: 'Difícil', emoji: '😓' },
  { value: 'very_hard', label: 'Muy Difícil', emoji: '💪' },
];

export function CreateTaskModal({
  isOpen,
  onClose,
  onSubmit,
  isLoading,
  initialData,
}: CreateTaskModalProps) {
  const [mode, setMode] = useState<FormMode>('quick');
  const [formData, setFormData] = useState({
    title: initialData?.title || '',
    description: initialData?.description || '',
    type: (initialData?.type || 'task') as TaskType,
    status: initialData?.status || 'pending',
    priority: initialData?.priority || 'medium',
    category: initialData?.category || 'personal',
    due_date: initialData?.due_date ? new Date(initialData.due_date).toISOString().split('T')[0] : '',
    dueTime: initialData?.dueTime || '',
    startDate: initialData?.startDate ? new Date(initialData.startDate).toISOString().split('T')[0] : '',
    energyRequired: initialData?.energyRequired || 'medium',
    difficulty: initialData?.difficulty || 'medium',
    estimatedTimeMinutes: initialData?.estimatedTimeMinutes || 0,
    tags: [],
  });
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!formData.title.trim()) {
      setError('El título es requerido');
      return;
    }

    try {
      await onSubmit({
        ...formData,
        due_date: formData.due_date ? new Date(formData.due_date) : undefined,
        startDate: formData.startDate ? new Date(formData.startDate) : undefined,
      });

      // Reset form
      setFormData({
        title: '',
        description: '',
        type: 'task',
        status: 'pending',
        priority: 'medium',
        category: 'personal',
        due_date: '',
        dueTime: '',
        startDate: '',
        energyRequired: 'medium',
        difficulty: 'medium',
        estimatedTimeMinutes: 0,
        tags: [],
      });
      setMode('quick');
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al crear/actualizar tarea');
    }
  };

  const modes: { id: FormMode; label: string; emoji: string; desc: string }[] = [
    { id: 'quick', label: 'Rápido', emoji: '⚡', desc: '~10s' },
    { id: 'standard', label: 'Estándar', emoji: '📝', desc: '~3m' },
    { id: 'advanced', label: 'Avanzado', emoji: '⚙️', desc: '~10m' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-background rounded-2xl border-2 border-border/40 p-8 w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-500/20 rounded-lg">
              <Plus className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-foreground">
                {initialData ? 'Editar Tarea' : 'Nueva Tarea'}
              </h2>
              <p className="text-xs text-muted-foreground mt-1">
                Modo: {mode === 'quick' ? 'Rápido ⚡' : mode === 'standard' ? 'Estándar 📝' : 'Avanzado ⚙️'}
              </p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-border/40 rounded-lg transition-colors">
            <X className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>

        {/* Mode Selector */}
        <div className="flex gap-2 mb-6 p-2 bg-slate-900/50 rounded-xl">
          {modes.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setMode(m.id)}
              className={`flex-1 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                mode === m.id
                  ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg'
                  : 'bg-slate-700/30 text-muted-foreground hover:bg-slate-700/50'
              }`}
            >
              <div>{m.emoji} {m.label}</div>
              <div className="text-xs opacity-70">{m.desc}</div>
            </button>
          ))}
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-500/10 border border-red-500/40 rounded-lg text-red-400 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Título */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Título *</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="Ej: Completar proyecto"
              className="w-full px-4 py-2 bg-slate-800/30 border border-border/40 rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:border-blue-500/60 transition-colors"
              autoFocus
            />
          </div>

          {/* QUICK MODE */}
          {mode === 'quick' && (
            <>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Categoría</label>
                <div className="grid grid-cols-2 gap-2">
                  {categories.slice(0, 4).map((cat) => (
                    <button
                      key={cat.value}
                      type="button"
                      onClick={() => setFormData({ ...formData, category: cat.value })}
                      className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                        formData.category === cat.value
                          ? 'bg-blue-500/30 text-blue-300 border border-blue-500/50'
                          : 'bg-slate-700/50 text-muted-foreground border border-transparent hover:bg-slate-700/70'
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Prioridad</label>
                <div className="grid grid-cols-2 gap-2">
                  {priorities.slice(0, 4).map((p) => (
                    <button
                      key={p.value}
                      type="button"
                      onClick={() => setFormData({ ...formData, priority: p.value as TaskPriority })}
                      className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                        formData.priority === p.value
                          ? 'bg-blue-500/30 text-blue-300 border border-blue-500/50'
                          : 'bg-slate-700/50 text-muted-foreground border border-transparent hover:bg-slate-700/70'
                      }`}
                    >
                      {p.emoji} {p.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Fecha de Vencimiento</label>
                <input
                  type="date"
                  value={formData.due_date}
                  onChange={(e) => setFormData({ ...formData, due_date: e.target.value })}
                  className="w-full px-4 py-2 bg-slate-800/30 border border-border/40 rounded-lg text-foreground focus:outline-none focus:border-blue-500/60 transition-colors"
                />
              </div>
            </>
          )}

          {/* STANDARD MODE */}
          {mode === 'standard' && (
            <>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Descripción</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Detalles adicionales..."
                  rows={3}
                  className="w-full px-4 py-2 bg-slate-800/30 border border-border/40 rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:border-blue-500/60 transition-colors resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Categoría</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-4 py-2 bg-slate-800/30 border border-border/40 rounded-lg text-foreground focus:outline-none focus:border-blue-500/60 transition-colors"
                  >
                    {categories.map((cat) => (
                      <option key={cat.value} value={cat.value}>
                        {cat.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Prioridad</label>
                  <select
                    value={formData.priority}
                    onChange={(e) => setFormData({ ...formData, priority: e.target.value as TaskPriority })}
                    className="w-full px-4 py-2 bg-slate-800/30 border border-border/40 rounded-lg text-foreground focus:outline-none focus:border-blue-500/60 transition-colors"
                  >
                    {priorities.map((p) => (
                      <option key={p.value} value={p.value}>
                        {p.emoji} {p.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Fecha de Inicio</label>
                  <input
                    type="date"
                    value={formData.startDate}
                    onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                    className="w-full px-4 py-2 bg-slate-800/30 border border-border/40 rounded-lg text-foreground focus:outline-none focus:border-blue-500/60 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Fecha de Vencimiento</label>
                  <input
                    type="date"
                    value={formData.due_date}
                    onChange={(e) => setFormData({ ...formData, due_date: e.target.value })}
                    className="w-full px-4 py-2 bg-slate-800/30 border border-border/40 rounded-lg text-foreground focus:outline-none focus:border-blue-500/60 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Tiempo Estimado (minutos)</label>
                <input
                  type="number"
                  value={formData.estimatedTimeMinutes}
                  onChange={(e) => setFormData({ ...formData, estimatedTimeMinutes: parseInt(e.target.value) || 0 })}
                  placeholder="30"
                  min="0"
                  step="15"
                  className="w-full px-4 py-2 bg-slate-800/30 border border-border/40 rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:border-blue-500/60 transition-colors"
                />
              </div>
            </>
          )}

          {/* ADVANCED MODE */}
          {mode === 'advanced' && (
            <>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Descripción</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Detalles adicionales..."
                  rows={4}
                  className="w-full px-4 py-2 bg-slate-800/30 border border-border/40 rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:border-blue-500/60 transition-colors resize-none"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Tipo</label>
                  <select
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value as TaskType })}
                    className="w-full px-3 py-2 bg-slate-800/30 border border-border/40 rounded-lg text-sm text-foreground focus:outline-none focus:border-blue-500/60 transition-colors"
                  >
                    {taskTypes.map((t) => (
                      <option key={t.value} value={t.value}>
                        {t.emoji} {t.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Estado</label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-800/30 border border-border/40 rounded-lg text-sm text-foreground focus:outline-none focus:border-blue-500/60 transition-colors"
                  >
                    {statuses.map((s) => (
                      <option key={s.value} value={s.value}>
                        {s.emoji} {s.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Categoría</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-800/30 border border-border/40 rounded-lg text-sm text-foreground focus:outline-none focus:border-blue-500/60 transition-colors"
                  >
                    {categories.map((c) => (
                      <option key={c.value} value={c.value}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Prioridad</label>
                  <select
                    value={formData.priority}
                    onChange={(e) => setFormData({ ...formData, priority: e.target.value as TaskPriority })}
                    className="w-full px-3 py-2 bg-slate-800/30 border border-border/40 rounded-lg text-sm text-foreground focus:outline-none focus:border-blue-500/60 transition-colors"
                  >
                    {priorities.map((p) => (
                      <option key={p.value} value={p.value}>
                        {p.emoji} {p.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Dificultad</label>
                  <select
                    value={formData.difficulty}
                    onChange={(e) => setFormData({ ...formData, difficulty: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-800/30 border border-border/40 rounded-lg text-sm text-foreground focus:outline-none focus:border-blue-500/60 transition-colors"
                  >
                    {difficulties.map((d) => (
                      <option key={d.value} value={d.value}>
                        {d.emoji} {d.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Energía Requerida</label>
                  <select
                    value={formData.energyRequired}
                    onChange={(e) => setFormData({ ...formData, energyRequired: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-800/30 border border-border/40 rounded-lg text-sm text-foreground focus:outline-none focus:border-blue-500/60 transition-colors"
                  >
                    {energyLevels.map((e) => (
                      <option key={e.value} value={e.value}>
                        {e.emoji} {e.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Fecha de Inicio</label>
                  <input
                    type="date"
                    value={formData.startDate}
                    onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                    className="w-full px-4 py-2 bg-slate-800/30 border border-border/40 rounded-lg text-foreground focus:outline-none focus:border-blue-500/60 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Fecha de Vencimiento</label>
                  <input
                    type="date"
                    value={formData.due_date}
                    onChange={(e) => setFormData({ ...formData, due_date: e.target.value })}
                    className="w-full px-4 py-2 bg-slate-800/30 border border-border/40 rounded-lg text-foreground focus:outline-none focus:border-blue-500/60 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Hora de Vencimiento</label>
                <input
                  type="time"
                  value={formData.dueTime}
                  onChange={(e) => setFormData({ ...formData, dueTime: e.target.value })}
                  className="w-full px-4 py-2 bg-slate-800/30 border border-border/40 rounded-lg text-foreground focus:outline-none focus:border-blue-500/60 transition-colors"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Tiempo Estimado (minutos)</label>
                <input
                  type="number"
                  value={formData.estimatedTimeMinutes}
                  onChange={(e) => setFormData({ ...formData, estimatedTimeMinutes: parseInt(e.target.value) || 0 })}
                  placeholder="30"
                  min="0"
                  step="15"
                  className="w-full px-4 py-2 bg-slate-800/30 border border-border/40 rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:border-blue-500/60 transition-colors"
                />
              </div>
            </>
          )}

          {/* Botones */}
          <div className="flex gap-3 pt-4 border-t border-border/20">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 bg-slate-700/30 hover:bg-slate-700/50 border border-border/40 text-foreground rounded-lg transition-colors font-medium"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="flex-1 px-4 py-2 bg-blue-500/30 hover:bg-blue-500/40 border border-blue-500/40 text-blue-300 rounded-lg transition-colors font-medium disabled:opacity-50"
            >
              {isLoading ? 'Guardando...' : initialData ? 'Actualizar' : 'Crear'}
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
}
