/**
 * @file ObjectivesSection.tsx
 * @description Sección OBJETIVOS - Preparada para módulo futuro
 * Muestra objetivos con progreso, porcentaje, fecha y estado
 */

'use client';

import { motion } from 'framer-motion';
import { Target, Calendar, CheckCircle2, AlertCircle } from 'lucide-react';

interface Objective {
  id: string;
  title: string;
  description?: string;
  progress: number;
  dueDate: Date;
  status: 'active' | 'completed' | 'paused' | 'overdue';
  category?: string;
  priority?: 'low' | 'medium' | 'high';
}

interface ObjectivesSectionProps {
  objectives?: Objective[];
  maxItems?: number;
}

const getStatusColor = (status: string) => {
  switch (status) {
    case 'completed':
      return 'border-green-500/30 bg-green-500/10 text-green-500';
    case 'active':
      return 'border-blue-500/30 bg-blue-500/10 text-blue-500';
    case 'paused':
      return 'border-yellow-500/30 bg-yellow-500/10 text-yellow-500';
    case 'overdue':
      return 'border-red-500/30 bg-red-500/10 text-red-500';
    default:
      return 'border-slate-500/30 bg-slate-500/10 text-slate-500';
  }
};

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'completed':
      return '✓';
    case 'active':
      return '→';
    case 'paused':
      return '⏸';
    case 'overdue':
      return '!';
    default:
      return '•';
  }
};

const getStatusLabel = (status: string) => {
  switch (status) {
    case 'completed':
      return 'Completado';
    case 'active':
      return 'En progreso';
    case 'paused':
      return 'En pausa';
    case 'overdue':
      return 'Vencido';
    default:
      return 'Desconocido';
  }
};

const getPriorityColor = (priority?: string) => {
  switch (priority) {
    case 'high':
      return 'bg-red-500/20 text-red-500';
    case 'medium':
      return 'bg-yellow-500/20 text-yellow-500';
    case 'low':
      return 'bg-green-500/20 text-green-500';
    default:
      return 'bg-slate-500/20 text-slate-500';
  }
};

const formatDate = (date: Date) => {
  const options: Intl.DateTimeFormatOptions = {
    month: 'short',
    day: 'numeric',
  };
  return date.toLocaleDateString('es-ES', options);
};

const daysRemaining = (date: Date) => {
  const now = new Date();
  const diff = date.getTime() - now.getTime();
  const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
  return days;
};

export function ObjectivesSection({
  objectives = [],
  maxItems = 6,
}: ObjectivesSectionProps) {
  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 100, damping: 15 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { type: 'spring', stiffness: 100, damping: 15 },
    },
  };

  const displayObjectives = objectives.slice(0, maxItems);
  const completedCount = objectives.filter((o) => o.status === 'completed').length;
  const activeCount = objectives.filter((o) => o.status === 'active').length;

  return (
    <motion.div variants={containerVariants} className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Target className="w-5 h-5 text-primary" />
          <h2 className="text-2xl font-bold text-foreground">Objetivos</h2>
        </div>
        <div className="text-sm text-muted-foreground">
          {completedCount} completados • {activeCount} en progreso
        </div>
      </div>

      {/* Objectives Grid */}
      {displayObjectives.length > 0 ? (
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
          variants={containerVariants}
        >
          {displayObjectives.map((objective) => {
            const remaining = daysRemaining(objective.dueDate);
            const isOverdue = remaining < 0 && objective.status !== 'completed';

            return (
              <motion.div
                key={objective.id}
                variants={itemVariants}
                className={`relative p-5 rounded-lg border-2 transition-all hover:shadow-lg ${getStatusColor(objective.status)}`}
              >
                {/* Header con estado */}
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="font-bold text-foreground text-sm">{objective.title}</h3>
                    {objective.description && (
                      <p className="text-xs text-muted-foreground mt-1">{objective.description}</p>
                    )}
                  </div>
                  <div className="flex items-center gap-2 ml-2">
                    {objective.priority && (
                      <span className={`px-2 py-1 rounded text-xs font-semibold ${getPriorityColor(objective.priority)}`}>
                        {objective.priority === 'high'
                          ? '🔴'
                          : objective.priority === 'medium'
                            ? '🟡'
                            : '🟢'}
                      </span>
                    )}
                  </div>
                </div>

                {/* Progreso */}
                <div className="space-y-2 mb-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">Progreso</span>
                    <span className="text-sm font-bold">{objective.progress}%</span>
                  </div>
                  <div className="w-full bg-slate-700/30 rounded-full h-2 overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-blue-500 to-cyan-500 h-full transition-all duration-500"
                      style={{ width: `${objective.progress}%` }}
                    ></div>
                  </div>
                </div>

                {/* Fecha y estado */}
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <Calendar className="w-3 h-3" />
                    {formatDate(objective.dueDate)}
                    {remaining > 0 && <span>({remaining}d)</span>}
                    {isOverdue && <span className="text-red-500 font-semibold ml-1">Vencido</span>}
                  </div>
                  <span className={`font-semibold ${getStatusColor(objective.status)}`}>
                    {getStatusLabel(objective.status)}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      ) : (
        <div className="flex items-center justify-center h-40 text-muted-foreground">
          <div className="text-center">
            <Target className="w-8 h-8 mx-auto mb-2 opacity-50" />
            <p>No hay objetivos creados</p>
            <p className="text-xs mt-1">Los objetivos aparecerán aquí cuando los crees</p>
          </div>
        </div>
      )}

      {/* Ver más */}
      {objectives.length > maxItems && (
        <button className="w-full py-2 text-sm font-semibold text-primary hover:text-primary/80 transition-colors">
          Ver todos los objetivos ({objectives.length})
        </button>
      )}

      {/* Nota informativa */}
      <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4 flex gap-3">
        <AlertCircle className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
        <div className="text-sm text-muted-foreground">
          <p className="font-semibold text-foreground">Próximamente</p>
          <p className="mt-1">El módulo de Objetivos está siendo preparado. Pronto podrás crear y rastrear tus objetivos aquí.</p>
        </div>
      </div>
    </motion.div>
  );
}
