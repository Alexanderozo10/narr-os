'use client';

import { motion } from 'framer-motion';

interface LoadingStateProps {
  message?: string;
}

export function LoadingState({ message = 'Cargando datos...' }: LoadingStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col items-center justify-center py-16"
    >
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
        className="mb-4"
      >
        <div className="h-12 w-12 rounded-full border-4 border-gray-200 dark:border-slate-700 border-t-blue-600 dark:border-t-blue-400" />
      </motion.div>
      <p className="text-gray-600 dark:text-gray-400 font-medium">
        {message}
      </p>
    </motion.div>
  );
}
