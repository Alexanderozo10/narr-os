'use client';

import { motion } from 'framer-motion';
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card } from '@/components/ui/Card';
import { RecommendationCard } from '@/components/finance/RecommendationCard';
import { ANIMATION } from '@/constants/theme';
import { Sparkles, Zap } from 'lucide-react';

// Dummy recommendations
const RECOMMENDATIONS = [
  {
    id: '1',
    title: 'Reduce Gastos en Servicios',
    description: 'Tu presupuesto de servicios se ha excedido en $20. Considera revisar tus suscripciones que no uses.',
    type: 'warning' as const,
    impact: 'high' as const,
    action: 'Ver detalles',
  },
  {
    id: '2',
    title: 'Aumenta tu Fondo de Emergencia',
    description: 'Tu fondo actual es de $7,200. Expertos recomiendan 3-6 meses de gastos ($7,500-$15,000).',
    type: 'goal' as const,
    impact: 'high' as const,
    action: 'Iniciar plan',
  },
  {
    id: '3',
    title: 'Oportunidad de Inversión',
    description: 'Con tu tasa de ahorro actual, podrías ahorrar $1,200 más al mes si reduces entretenimiento.',
    type: 'opportunity' as const,
    impact: 'medium' as const,
    action: 'Ver opciones',
  },
  {
    id: '4',
    title: 'Mejora tu Tasa de Ahorro',
    description: 'Tu tasa de ahorro es 42%. Intenta llegar al 50% en los próximos 3 meses.',
    type: 'savings' as const,
    impact: 'medium' as const,
    action: 'Ver progreso',
  },
  {
    id: '5',
    title: 'Consolidación de Deudas',
    description: 'Tienes 3 deudas con tasas de 8.5%, 18.9% y 12%. Considera consolidarlas.',
    type: 'warning' as const,
    impact: 'high' as const,
    action: 'Comparar opciones',
  },
  {
    id: '6',
    title: 'Meta: Vacaciones en Lograda',
    description: 'Vas 50% del camino hacia tus vacaciones ($2,500 de $5,000). Continúa así.',
    type: 'savings' as const,
    impact: 'low' as const,
    action: 'Ver meta',
  },
];

export default function RecommendationsPage() {
  const highPriority = RECOMMENDATIONS.filter(r => r.impact === 'high');
  const mediumLow = RECOMMENDATIONS.filter(r => r.impact !== 'high');

  return (
    <ProtectedRoute>
      <DashboardLayout>
        <motion.div
          className="space-y-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="max-w-7xl mx-auto space-y-8">

            {/* Banner */}
            <motion.div
              className="bg-gradient-to-br from-indigo-600 via-purple-500 to-pink-600 rounded-2xl p-8 md:p-12 shadow-xl"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="flex items-start gap-4">
                <Sparkles className="w-12 h-12 text-yellow-300 flex-shrink-0" />
                <div>
                  <h1 className="text-4xl md:text-5xl font-bold mb-2 text-white drop-shadow-lg">
                    ✨ Recomendaciones de IA
                  </h1>
                  <p className="text-lg text-slate-100 drop-shadow-md">
                    Insights personalizados basados en tu comportamiento financiero
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Stats */}
            <motion.div
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
              initial="hidden"
              animate="visible"
              variants={ANIMATION.staggerContainer}
            >
              <motion.div variants={ANIMATION.staggerItem}>
                <Card className="p-6">
                  <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-2">
                    Total Recomendaciones
                  </p>
                  <p className="text-3xl font-bold text-purple-600 dark:text-purple-400">
                    {RECOMMENDATIONS.length}
                  </p>
                </Card>
              </motion.div>
              <motion.div variants={ANIMATION.staggerItem}>
                <Card className="p-6">
                  <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-2">
                    Prioridad Alta
                  </p>
                  <p className="text-3xl font-bold text-red-600 dark:text-red-400">
                    {highPriority.length}
                  </p>
                </Card>
              </motion.div>
              <motion.div variants={ANIMATION.staggerItem}>
                <Card className="p-6">
                  <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-2">
                    Potencial de Ahorro
                  </p>
                  <p className="text-3xl font-bold text-green-600 dark:text-green-400">
                    $1,200
                  </p>
                </Card>
              </motion.div>
            </motion.div>

            {/* High Priority */}
            {highPriority.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <div className="flex items-center gap-2 mb-4">
                  <Zap className="text-red-600 w-5 h-5" />
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                    Acciones Prioritarias
                  </h2>
                </div>
                <motion.div
                  className="grid grid-cols-1 md:grid-cols-2 gap-6"
                  initial="hidden"
                  animate="visible"
                  variants={ANIMATION.staggerContainer}
                >
                  {highPriority.map((rec) => (
                    <motion.div key={rec.id} variants={ANIMATION.staggerItem}>
                      <RecommendationCard {...rec} />
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>
            )}

            {/* Other Recommendations */}
            {mediumLow.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  Más Recomendaciones
                </h2>
                <motion.div
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                  initial="hidden"
                  animate="visible"
                  variants={ANIMATION.staggerContainer}
                >
                  {mediumLow.map((rec) => (
                    <motion.div key={rec.id} variants={ANIMATION.staggerItem}>
                      <RecommendationCard {...rec} />
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>
            )}

            {/* AI Info */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="rounded-xl border border-indigo-200 dark:border-indigo-900 bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-950 dark:to-purple-950 p-6"
            >
              <p className="text-sm text-indigo-900 dark:text-indigo-100">
                <strong>✨ Powered by Claude AI:</strong> Estas recomendaciones se generan automáticamente analizando tus patrones de gasto, metas financieras y métricas de desempeño. Se actualizan regularmente a medida que cambian tus datos.
              </p>
            </motion.div>

          </div>
        </motion.div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
