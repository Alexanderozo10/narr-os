'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';
import { ModulePage } from '@/components/ModulePage';
import { Card } from '@/components/ui/Card';
import { ANIMATION } from '@/constants/theme';
import { Plus, Trophy } from 'lucide-react';

export default function GamificationPage() {
  const [isChallengeModalOpen, setIsChallengeModalOpen] = useState(false);

  return (
    <ProtectedRoute>
      <ModulePage
        title="Gamificación"
        description="Sigue tu progreso y desbloquea logros"
        icon={<Trophy size={40} className="text-amber-600 dark:text-amber-400" />}
        actions={
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsChallengeModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-amber-500/30 hover:bg-amber-500/40 border border-amber-500/40 text-amber-300 rounded-lg transition-colors text-sm"
          >
            <Plus className="w-4 h-4" />
            Nuevo Reto
          </motion.button>
        }
      >
        <motion.div className="space-y-8" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
          <div className="space-y-8">

            {/* Metrics */}
            <motion.div className="grid grid-cols-1 md:grid-cols-3 gap-6" initial="hidden" animate="visible" variants={ANIMATION.staggerContainer}>
              <motion.div variants={ANIMATION.staggerItem}>
                <Card className="p-6">
                  <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-2">Puntos Totales</p>
                  <p className="text-3xl font-bold text-amber-600 dark:text-amber-400">2,450</p>
                </Card>
              </motion.div>
              <motion.div variants={ANIMATION.staggerItem}>
                <Card className="p-6">
                  <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-2">Logros</p>
                  <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">12/28</p>
                </Card>
              </motion.div>
              <motion.div variants={ANIMATION.staggerItem}>
                <Card className="p-6">
                  <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-2">Nivel</p>
                  <p className="text-3xl font-bold text-purple-600 dark:text-purple-400">8</p>
                </Card>
              </motion.div>
            </motion.div>

            {/* Content */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
              <Card className="p-8 text-center">
                <p className="text-gray-600 dark:text-gray-400">⭐ Sistema de logros en desarrollo</p>
              </Card>
            </motion.div>
          </div>
        </motion.div>
      </ModulePage>
    </ProtectedRoute>
  );
}
