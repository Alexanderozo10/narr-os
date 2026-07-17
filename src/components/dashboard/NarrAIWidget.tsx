/**
 * @file NarrAIWidget.tsx
 * @description Widget NARR AI - Recomendaciones inteligentes basadas en datos reales
 * Genera sugerencias automáticas analizando patrones y datos del usuario
 */

'use client';

import { motion } from 'framer-motion';
import { Sparkles, Lightbulb, TrendingUp, AlertCircle, CheckCircle2 } from 'lucide-react';

interface Recommendation {
  id: string;
  title: string;
  description: string;
  type: 'opportunity' | 'warning' | 'insight' | 'suggestion';
  priority: 'high' | 'medium' | 'low';
  action?: {
    label: string;
    href: string;
  };
}

interface NarrAIWidgetProps {
  recommendations?: Recommendation[];
  maxItems?: number;
  lifeScore?: number;
  hoursFreeBetween?: { start: number; end: number };
  expenseChange?: number;
  overdueTasks?: number;
  completedToday?: number;
}

const getRecommendationColor = (type: string) => {
  switch (type) {
    case 'opportunity':
      return 'border-green-500/30 bg-green-500/10';
    case 'warning':
      return 'border-red-500/30 bg-red-500/10';
    case 'insight':
      return 'border-blue-500/30 bg-blue-500/10';
    case 'suggestion':
      return 'border-purple-500/30 bg-purple-500/10';
    default:
      return 'border-slate-500/30 bg-slate-500/10';
  }
};

const getRecommendationIcon = (type: string) => {
  switch (type) {
    case 'opportunity':
      return <CheckCircle2 className="w-5 h-5 text-green-500" />;
    case 'warning':
      return <AlertCircle className="w-5 h-5 text-red-500" />;
    case 'insight':
      return <TrendingUp className="w-5 h-5 text-blue-500" />;
    case 'suggestion':
      return <Lightbulb className="w-5 h-5 text-purple-500" />;
    default:
      return <Sparkles className="w-5 h-5 text-slate-500" />;
  }
};

const generateSmartRecommendations = (
  lifeScore?: number,
  hoursFreeBetween?: { start: number; end: number },
  expenseChange?: number,
  overdueTasks?: number,
  completedToday?: number
): Recommendation[] => {
  const recommendations: Recommendation[] = [];

  // Recomendación basada en Life Score
  if (lifeScore && lifeScore < 60) {
    recommendations.push({
      id: 'lifescore-low',
      title: 'Mejora tu Life Score',
      description: `Tu Life Score está en ${lifeScore}. Completa más hábitos o tareas para aumentarlo.`,
      type: 'warning',
      priority: 'high',
      action: { label: 'Ver hábitos', href: '/dashboard/habits' },
    });
  }

  // Recomendación por tareas vencidas
  if (overdueTasks && overdueTasks > 0) {
    recommendations.push({
      id: 'overdue-tasks',
      title: 'Tienes tareas vencidas',
      description: `Tienes ${overdueTasks} tarea${overdueTasks > 1 ? 's' : ''} vencida${overdueTasks > 1 ? 's' : ''}. Prioriza completarlas.`,
      type: 'warning',
      priority: 'high',
      action: { label: 'Ver tareas', href: '/dashboard/tasks' },
    });
  }

  // Recomendación por horas libres
  if (hoursFreeBetween) {
    recommendations.push({
      id: 'free-time',
      title: `Tiempo libre entre las ${hoursFreeBetween.start}:00 y ${hoursFreeBetween.end}:00`,
      description: 'Tienes bloques de tiempo disponible. Considera programar actividades importantes.',
      type: 'opportunity',
      priority: 'medium',
      action: { label: 'Crear evento', href: '/dashboard/calendar?action=new' },
    });
  }

  // Recomendación por gastos
  if (expenseChange && expenseChange > 0) {
    recommendations.push({
      id: 'expense-change',
      title: `Tus gastos aumentaron un ${Math.round(expenseChange)}%`,
      description: 'Tus gastos subieron comparado con el mes anterior. Revisa tus movimientos.',
      type: 'insight',
      priority: 'medium',
      action: { label: 'Ver finanzas', href: '/dashboard/finance' },
    });
  }

  // Recomendación por productividad
  if (completedToday && completedToday === 0) {
    recommendations.push({
      id: 'no-completions',
      title: 'Aún no has completado nada hoy',
      description: 'Completa tu primer hábito o tarea para começar tu racha.',
      type: 'suggestion',
      priority: 'medium',
      action: { label: 'Ver hábitos', href: '/dashboard/habits' },
    });
  } else if (completedToday && completedToday > 5) {
    recommendations.push({
      id: 'great-productivity',
      title: `¡Has completado ${completedToday} items hoy!`,
      description: 'Excelente productividad. ¡Sigue así! 🔥',
      type: 'opportunity',
      priority: 'low',
    });
  }

  return recommendations;
};

export function NarrAIWidget({
  recommendations = [],
  maxItems = 4,
  lifeScore,
  hoursFreeBetween,
  expenseChange,
  overdueTasks,
  completedToday,
}: NarrAIWidgetProps) {
  // Generar recomendaciones si no se proporcionan
  const smartRecommendations =
    recommendations.length === 0
      ? generateSmartRecommendations(
          lifeScore,
          hoursFreeBetween,
          expenseChange,
          overdueTasks,
          completedToday
        )
      : recommendations;

  const displayRecommendations = smartRecommendations.slice(0, maxItems);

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

  return (
    <motion.div variants={containerVariants} className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-lg">
          <Sparkles className="w-6 h-6 text-purple-500" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-foreground">NARR AI</h2>
          <p className="text-sm text-muted-foreground">Recomendaciones inteligentes personalizadas</p>
        </div>
      </div>

      {/* Recommendations */}
      {displayRecommendations.length > 0 ? (
        <motion.div className="space-y-3" variants={containerVariants}>
          {displayRecommendations.map((rec) => (
            <motion.div
              key={rec.id}
              variants={itemVariants}
              className={`relative p-4 rounded-lg border-2 transition-all hover:shadow-lg ${getRecommendationColor(rec.type)}`}
            >
              <div className="flex gap-3">
                {/* Icon */}
                <div className="flex-shrink-0 flex items-start justify-center pt-0.5">
                  {getRecommendationIcon(rec.type)}
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-bold text-foreground text-sm">{rec.title}</h3>
                      <p className="text-xs text-muted-foreground mt-1">{rec.description}</p>
                    </div>
                    {rec.priority === 'high' && (
                      <span className="px-2 py-1 bg-red-500/20 text-red-500 text-xs font-semibold rounded">
                        Urgente
                      </span>
                    )}
                  </div>

                  {/* Action Button */}
                  {rec.action && (
                    <a
                      href={rec.action.href}
                      className="inline-block mt-3 px-3 py-1 text-xs font-semibold text-primary hover:text-primary/80 transition-colors"
                    >
                      → {rec.action.label}
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      ) : (
        <div className="flex items-center justify-center h-40 text-muted-foreground">
          <div className="text-center">
            <Sparkles className="w-8 h-8 mx-auto mb-2 opacity-50" />
            <p>Todo está en orden</p>
            <p className="text-xs mt-1">No hay recomendaciones en este momento</p>
          </div>
        </div>
      )}

      {/* Info Note */}
      <div className="bg-slate-700/20 border border-slate-500/30 rounded-lg p-3 text-xs text-muted-foreground">
        <p>
          💡 <span className="font-semibold">Nota:</span> Las recomendaciones se generan automáticamente
          analizando tus datos en tiempo real. Más inteligencia artificial próximamente.
        </p>
      </div>
    </motion.div>
  );
}
