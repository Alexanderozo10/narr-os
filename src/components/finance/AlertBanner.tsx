'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, AlertCircle, CheckCircle, Info, AlertTriangle } from 'lucide-react';
import { useState } from 'react';

export type AlertType = 'error' | 'success' | 'info' | 'warning';

interface AlertBannerProps {
  type: AlertType;
  title: string;
  message: string;
  dismissible?: boolean;
  onDismiss?: () => void;
}

const alertConfig = {
  error: {
    icon: AlertCircle,
    bgColor: 'from-red-50 to-red-100 dark:from-red-950 dark:to-red-900',
    borderColor: 'border-red-200 dark:border-red-800',
    textColor: 'text-red-900 dark:text-red-100',
    titleColor: 'text-red-800 dark:text-red-200',
  },
  success: {
    icon: CheckCircle,
    bgColor: 'from-green-50 to-green-100 dark:from-green-950 dark:to-green-900',
    borderColor: 'border-green-200 dark:border-green-800',
    textColor: 'text-green-900 dark:text-green-100',
    titleColor: 'text-green-800 dark:text-green-200',
  },
  warning: {
    icon: AlertTriangle,
    bgColor: 'from-amber-50 to-amber-100 dark:from-amber-950 dark:to-amber-900',
    borderColor: 'border-amber-200 dark:border-amber-800',
    textColor: 'text-amber-900 dark:text-amber-100',
    titleColor: 'text-amber-800 dark:text-amber-200',
  },
  info: {
    icon: Info,
    bgColor: 'from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900',
    borderColor: 'border-blue-200 dark:border-blue-800',
    textColor: 'text-blue-900 dark:text-blue-100',
    titleColor: 'text-blue-800 dark:text-blue-200',
  },
};

export function AlertBanner({
  type,
  title,
  message,
  dismissible = true,
  onDismiss,
}: AlertBannerProps) {
  const [isVisible, setIsVisible] = useState(true);

  const config = alertConfig[type];
  const Icon = config.icon;

  const handleDismiss = () => {
    setIsVisible(false);
    onDismiss?.();
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: -10, height: 0 }}
          animate={{ opacity: 1, y: 0, height: 'auto' }}
          exit={{ opacity: 0, y: -10, height: 0 }}
          transition={{ duration: 0.3 }}
          className={`bg-gradient-to-r ${config.bgColor} border-l-4 ${config.borderColor} rounded-lg p-4 mb-6`}
        >
          <div className="flex items-start gap-3">
            <Icon className="flex-shrink-0 mt-0.5" size={20} />
            <div className="flex-1">
              <h3 className={`font-semibold ${config.titleColor}`}>
                {title}
              </h3>
              <p className={`text-sm mt-1 ${config.textColor}`}>
                {message}
              </p>
            </div>
            {dismissible && (
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleDismiss}
                className={`flex-shrink-0 ${config.textColor} hover:opacity-70 transition-opacity`}
              >
                <X size={20} />
              </motion.button>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
