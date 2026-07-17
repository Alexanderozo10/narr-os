'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';
import { ModulePage } from '@/components/ModulePage';
import { Card } from '@/components/ui/Card';
import { ANIMATION } from '@/constants/theme';
import { Plus, Sparkles } from 'lucide-react';

export default function AIPage() {
  const [isConversationModalOpen, setIsConversationModalOpen] = useState(false);

  return (
    <ProtectedRoute>
      <ModulePage
        title="IA"
        description="Interactúa con NARR AI para obtener recomendaciones personalizadas"
        icon={<Sparkles size={40} className="text-violet-600 dark:text-violet-400" />}
        actions={
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsConversationModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-violet-500/30 hover:bg-violet-500/40 border border-violet-500/40 text-violet-300 rounded-lg transition-colors text-sm"
          >
            <Plus className="w-4 h-4" />
            Nueva Conversación
          </motion.button>
        }
      >
        <motion.div className="space-y-8" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
          <div className="space-y-8">

            {/* Metrics */}
            <motion.div className="grid grid-cols-1 md:grid-cols-3 gap-6" initial="hidden" animate="visible" variants={ANIMATION.staggerContainer}>
              <motion.div variants={ANIMATION.staggerItem}>
                <Card className="p-6">
                  <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-2">Conversaciones</p>
                  <p className="text-3xl font-bold text-violet-600 dark:text-violet-400">24</p>
                </Card>
              </motion.div>
              <motion.div variants={ANIMATION.staggerItem}>
                <Card className="p-6">
                  <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-2">Tokens Usados</p>
                  <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">45.2K</p>
                </Card>
              </motion.div>
              <motion.div variants={ANIMATION.staggerItem}>
                <Card className="p-6">
                  <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-2">Suscripción</p>
                  <p className="text-3xl font-bold text-green-600 dark:text-green-400">Pro</p>
                </Card>
              </motion.div>
            </motion.div>

            {/* Content */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
              <Card className="p-8 text-center">
                <p className="text-gray-600 dark:text-gray-400">🤖 Panel de IA en desarrollo</p>
              </Card>
            </motion.div>
          </div>
        </motion.div>
      </ModulePage>
    </ProtectedRoute>
  );
}
