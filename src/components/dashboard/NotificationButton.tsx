/**
 * @file NotificationButton.tsx
 * @description Botón de notificaciones con badge.
 */

'use client';

import { Bell } from 'lucide-react';
import { useState } from 'react';
import { motion } from 'framer-motion';

interface NotificationButtonProps {
  count?: number;
  onClick?: () => void;
}

/**
 * NotificationButton - Centro de notificaciones
 */
export function NotificationButton({ count = 3, onClick }: NotificationButtonProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleClick = () => {
    setIsOpen(!isOpen);
    onClick?.();
  };

  return (
    <div className="relative">
      <button
        onClick={handleClick}
        className="relative p-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
      >
        <Bell size={20} />
        {count > 0 && (
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute top-1 right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold"
          >
            {count > 9 ? '9+' : count}
          </motion.span>
        )}
      </button>

      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="absolute right-0 mt-2 w-80 bg-white dark:bg-slate-800 rounded-lg shadow-lg border border-gray-200 dark:border-slate-700 z-50"
        >
          <div className="p-4 border-b border-gray-200 dark:border-slate-700">
            <h3 className="font-semibold text-gray-900 dark:text-white">Notificaciones</h3>
          </div>
          <div className="max-h-96 overflow-y-auto">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="p-4 border-b border-gray-100 dark:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-700 cursor-pointer transition-colors"
              >
                <p className="text-sm font-medium text-gray-900 dark:text-white">Notificación {i + 1}</p>
                <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">Hace {i + 1} minutos</p>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}
