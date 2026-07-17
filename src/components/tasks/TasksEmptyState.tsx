'use client';

import { motion } from 'framer-motion';

interface TasksEmptyStateProps {
  onCreateClick?: () => void;
}

/**
 * TasksEmptyState Component
 * Empty state atractivo cuando no hay tareas pendientes
 * Motivador y con call-to-action claro
 */
export const TasksEmptyState = ({ onCreateClick }: TasksEmptyStateProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className="rounded-xl border-2 border-dashed border-gray-300 dark:border-slate-600 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-950 dark:to-purple-950 p-8 md:p-16 text-center"
    >
      {/* Animated Icon */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 3, repeat: Infinity }}
        className="mb-6 text-6xl"
      >
        ✨
      </motion.div>

      {/* Title */}
      <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2">
        ¡Sin tareas pendientes!
      </h3>

      {/* Description */}
      <p className="text-gray-600 dark:text-gray-400 mb-4 text-lg">
        Excelente trabajo. Todas tus tareas están completadas o no has creado ninguna.
      </p>

      {/* Motivational Message */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mb-8 rounded-lg bg-white/50 dark:bg-slate-800/50 p-4 backdrop-blur"
      >
        <p className="text-sm text-gray-600 dark:text-gray-400 italic">
          "La mejor manera de predecir el futuro es creándolo. Crea una tarea para comenzar."
        </p>
      </motion.div>

      {/* CTA Button */}
      {onCreateClick && (
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onCreateClick}
          className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-3 font-semibold text-white hover:from-blue-700 hover:to-purple-700 transition-all shadow-lg"
        >
          <span>✨</span>
          Crear Primera Tarea
        </motion.button>
      )}

      {/* Tips */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mt-8 text-xs text-gray-500 dark:text-gray-500 space-y-2"
      >
        <p>💡 Tip: Usa el modo Rápido para crear tareas en menos de 10 segundos</p>
        <p>📱 Compatible con mobile, tablet y desktop</p>
      </motion.div>
    </motion.div>
  );
};

export default TasksEmptyState;
