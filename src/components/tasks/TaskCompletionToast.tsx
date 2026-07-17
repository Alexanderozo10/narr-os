'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Check, Star } from 'lucide-react';

interface TaskCompletionToastProps {
  isVisible: boolean;
  taskTitle: string;
  xpReward: number;
  coinsReward: number;
  onClose: () => void;
}

/**
 * TaskCompletionToast Component
 * Toast elegante que muestra cuando se completa una tarea
 * Incluye feedback visual de recompensas
 */
export const TaskCompletionToast = ({
  isVisible,
  taskTitle,
  xpReward,
  coinsReward,
  onClose,
}: TaskCompletionToastProps) => {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 50, scale: 0.95 }}
          transition={{ type: 'spring', damping: 20, stiffness: 300 }}
          onAnimationComplete={() => {
            setTimeout(onClose, 3000);
          }}
          className="fixed bottom-6 right-6 z-50 max-w-sm rounded-xl border border-green-200 bg-gradient-to-r from-green-50 to-emerald-50 p-4 shadow-lg dark:border-green-900 dark:from-green-950 dark:to-emerald-950"
        >
          <div className="flex items-start gap-4">
            {/* Success Icon */}
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 0.5 }}
              className="flex-shrink-0 rounded-full bg-green-500 p-2"
            >
              <Check size={24} className="text-white" />
            </motion.div>

            {/* Content */}
            <div className="flex-1">
              <h3 className="font-semibold text-green-900 dark:text-green-100">
                ¡Tarea completada!
              </h3>
              <p className="text-sm text-green-800 dark:text-green-200 line-clamp-2">
                {taskTitle}
              </p>

              {/* Rewards */}
              <div className="mt-3 flex gap-3">
                {xpReward > 0 && (
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 }}
                    className="flex items-center gap-1 rounded-lg bg-yellow-100 px-2 py-1 dark:bg-yellow-900"
                  >
                    <Star size={16} className="text-yellow-600 dark:text-yellow-300" />
                    <span className="text-xs font-bold text-yellow-700 dark:text-yellow-200">
                      +{xpReward} XP
                    </span>
                  </motion.div>
                )}

                {coinsReward > 0 && (
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.15 }}
                    className="flex items-center gap-1 rounded-lg bg-amber-100 px-2 py-1 dark:bg-amber-900"
                  >
                    <span className="text-xs">💰</span>
                    <span className="text-xs font-bold text-amber-700 dark:text-amber-200">
                      +{coinsReward}
                    </span>
                  </motion.div>
                )}
              </div>
            </div>

            {/* Close Button */}
            <button
              onClick={onClose}
              className="text-green-600 hover:text-green-700 dark:text-green-400 dark:hover:text-green-300"
              aria-label="Cerrar"
            >
              ✕
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default TaskCompletionToast;
