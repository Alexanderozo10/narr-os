/**
 * @file AIRecommendations.tsx
 * @description AI-powered habit recommendations and insights panel
 *
 * Displays intelligent recommendations based on user's habit patterns,
 * completion history, and personal development goals.
 */

'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Lightbulb, TrendingUp, Target, Clock, AlertCircle, CheckCircle } from 'lucide-react';
import { HabitRecommendation, HabitInsights } from '@/types/habit';
import { Card } from '@/components/ui/Card';

export interface AIRecommendationsProps {
  /** AI insights and recommendations */
  insights: HabitInsights;
  /** Loading state */
  isLoading?: boolean;
  /** Callback when user takes an action */
  onAction?: (recommendation: HabitRecommendation) => void;
}

/**
 * Get icon for recommendation type
 */
function getRecommendationIcon(type: string) {
  switch (type) {
    case 'suggest_new':
      return <Target className="w-5 h-5 text-blue-500" />;
    case 'missing_category':
      return <AlertCircle className="w-5 h-5 text-orange-500" />;
    case 'motivation':
      return <TrendingUp className="w-5 h-5 text-green-500" />;
    case 'schedule':
      return <Clock className="w-5 h-5 text-purple-500" />;
    case 'streak':
      return <CheckCircle className="w-5 h-5 text-red-500" />;
    default:
      return <Lightbulb className="w-5 h-5 text-yellow-500" />;
  }
}

/**
 * Get badge color for priority
 */
function getPriorityColor(priority: string) {
  switch (priority) {
    case 'high':
      return 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200';
    case 'medium':
      return 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200';
    case 'low':
      return 'bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200';
    default:
      return 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200';
  }
}

/**
 * AIRecommendations component
 */
export function AIRecommendations({
  insights,
  isLoading = false,
  onAction,
}: AIRecommendationsProps) {
  if (isLoading) {
    return (
      <Card className="p-6 space-y-4">
        <div className="flex items-center gap-2 mb-4">
          <Lightbulb className="w-5 h-5 text-yellow-500" />
          <h3 className="text-lg font-bold text-gray-900 dark:text-white">
            Recomendaciones de IA
          </h3>
        </div>
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-16 bg-gray-200 dark:bg-gray-700 rounded-lg animate-pulse"
            />
          ))}
        </div>
      </Card>
    );
  }

  const { recommendations, habitHealth, motivationLevel } = insights;

  return (
    <motion.div
      className="space-y-6"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Header with metrics */}
      <Card className="p-6 bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-900 dark:to-cyan-900">
        <div className="flex items-center gap-3 mb-4">
          <Lightbulb className="w-6 h-6 text-yellow-500" />
          <h3 className="text-xl font-bold text-gray-900 dark:text-white">
            Recomendaciones de IA
          </h3>
        </div>

        <div className="grid grid-cols-2 gap-4 mt-4">
          {/* Habit Health */}
          <div className="bg-white dark:bg-gray-800 rounded-lg p-4">
            <p className="text-xs text-gray-600 dark:text-gray-400 mb-2">
              Salud de Hábitos
            </p>
            <div className="flex items-end gap-2">
              <span className="text-2xl font-bold text-gray-900 dark:text-white">
                {Math.round(habitHealth)}%
              </span>
              <div className="flex-1 h-1 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-green-400 to-emerald-600"
                  initial={{ width: 0 }}
                  animate={{ width: `${habitHealth}%` }}
                  transition={{ duration: 1, ease: 'easeOut' }}
                />
              </div>
            </div>
          </div>

          {/* Motivation Level */}
          <div className="bg-white dark:bg-gray-800 rounded-lg p-4">
            <p className="text-xs text-gray-600 dark:text-gray-400 mb-2">
              Nivel de Motivación
            </p>
            <div className="flex items-end gap-2">
              <span className="text-2xl font-bold text-gray-900 dark:text-white">
                {Math.round(motivationLevel)}%
              </span>
              <div className="flex-1 h-1 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-orange-400 to-red-600"
                  initial={{ width: 0 }}
                  animate={{ width: `${motivationLevel}%` }}
                  transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
                />
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Recommendations List */}
      <div className="space-y-3">
        <h4 className="text-sm font-semibold text-gray-600 dark:text-gray-400">
          Acciones Sugeridas
        </h4>
        <AnimatePresence>
          {recommendations.length > 0 ? (
            recommendations.map((rec, index) => (
              <motion.div
                key={rec.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2, delay: index * 0.05 }}
              >
                <Card className="p-4 hover:shadow-md transition-shadow border-l-4 border-blue-400">
                  <div className="flex gap-3">
                    {/* Icon */}
                    <div className="flex-shrink-0 pt-1">
                      {getRecommendationIcon(rec.type)}
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <h5 className="font-semibold text-gray-900 dark:text-white">
                          {rec.message}
                        </h5>
                        <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium whitespace-nowrap ${getPriorityColor(rec.priority)}`}>
                          {rec.priority === 'high'
                            ? 'Alta'
                            : rec.priority === 'medium'
                            ? 'Media'
                            : 'Baja'}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                        {rec.reason}
                      </p>

                      {rec.suggestedAction && (
                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => onAction?.(rec)}
                          className="text-sm font-medium px-3 py-1 rounded-lg bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 hover:bg-blue-200 dark:hover:bg-blue-800 transition-colors"
                        >
                          {rec.suggestedAction.action === 'create_habit'
                            ? 'Crear Hábito'
                            : rec.suggestedAction.action === 'adjust_time'
                            ? 'Ajustar Horario'
                            : 'Completar Ahora'}
                        </motion.button>
                      )}
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))
          ) : (
            <Card className="p-6 text-center bg-green-50 dark:bg-green-900 border-2 border-green-200 dark:border-green-700">
              <CheckCircle className="w-8 h-8 mx-auto mb-2 text-green-600 dark:text-green-400" />
              <p className="text-gray-700 dark:text-gray-300 font-semibold">
                ¡Vas muy bien! No hay recomendaciones por ahora
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                Continúa completando tus hábitos para mantener tu motivación
              </p>
            </Card>
          )}
        </AnimatePresence>
      </div>

      {/* Insights Summary */}
      {(insights.topCategory || insights.peakProductivityTime) && (
        <Card className="p-4 bg-gray-50 dark:bg-gray-800">
          <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">
            Información sobre tu Patrones
          </h4>
          <div className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
            {insights.topCategory && (
              <p>
                📊 Tu categoría más fuerte es{' '}
                <span className="font-semibold text-blue-600 dark:text-blue-400">
                  {insights.topCategory}
                </span>
              </p>
            )}
            {insights.peakProductivityTime && (
              <p>
                🕐 Eres más productivo alrededor de las{' '}
                <span className="font-semibold text-orange-600 dark:text-orange-400">
                  {insights.peakProductivityTime}
                </span>
              </p>
            )}
            {insights.improvingHabits.length > 0 && (
              <p>
                📈 {insights.improvingHabits.length} hábito(s) con tendencia mejorante
              </p>
            )}
            {insights.decliningHabits.length > 0 && (
              <p>
                📉 {insights.decliningHabits.length} hábito(s) necesita(n) atención
              </p>
            )}
          </div>
        </Card>
      )}
    </motion.div>
  );
}
