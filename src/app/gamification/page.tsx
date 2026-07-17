'use client';

import { motion } from 'framer-motion';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

export default function GamificationPage() {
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
          <h1 className="text-4xl md:text-5xl font-bold mb-2">🏆 Gamificación</h1>
          <p className="text-lg text-white/90">Tu progreso y logros</p>
        </motion.div>

        {/* Under Construction */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          <Card className="p-12 text-center">
            <div className="text-8xl mb-6" role="img" aria-label="game controller">🎮</div>
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-3">En construcción</h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 mb-6">
              Tu sistema de recompensas y logros estará disponible muy pronto
            </p>
            <Badge variant="warning" size="md">
              ⚙️ Próximamente
            </Badge>
          </Card>
        </motion.div>
      </motion.div>
    </DashboardLayout>
  );
}
