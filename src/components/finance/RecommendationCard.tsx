'use client';

import { motion } from 'framer-motion';
import { Card } from '@/components/ui/Card';
import { Sparkles, TrendingUp, AlertCircle, Target } from 'lucide-react';

export interface RecommendationCardProps {
  id: string;
  title: string;
  description: string;
  type: 'savings' | 'warning' | 'opportunity' | 'goal';
  impact: 'high' | 'medium' | 'low';
  action?: string;
}

const typeConfig = {
  savings: {
    icon: TrendingUp,
    bgColor: 'from-green-50 to-emerald-50 dark:from-green-950 dark:to-emerald-950',
    borderColor: 'border-green-200 dark:border-green-800',
    textColor: 'text-green-900 dark:text-green-100',
    titleColor: 'text-green-700 dark:text-green-300',
    emoji: '💚',
  },
  warning: {
    icon: AlertCircle,
    bgColor: 'from-red-50 to-orange-50 dark:from-red-950 dark:to-orange-950',
    borderColor: 'border-red-200 dark:border-red-800',
    textColor: 'text-red-900 dark:text-red-100',
    titleColor: 'text-red-700 dark:text-red-300',
    emoji: '⚠️',
  },
  opportunity: {
    icon: Sparkles,
    bgColor: 'from-blue-50 to-cyan-50 dark:from-blue-950 dark:to-cyan-950',
    borderColor: 'border-blue-200 dark:border-blue-800',
    textColor: 'text-blue-900 dark:text-blue-100',
    titleColor: 'text-blue-700 dark:text-blue-300',
    emoji: '✨',
  },
  goal: {
    icon: Target,
    bgColor: 'from-purple-50 to-pink-50 dark:from-purple-950 dark:to-pink-950',
    borderColor: 'border-purple-200 dark:border-purple-800',
    textColor: 'text-purple-900 dark:text-purple-100',
    titleColor: 'text-purple-700 dark:text-purple-300',
    emoji: '🎯',
  },
};

export function RecommendationCard({
  title,
  description,
  type,
  impact,
  action,
}: RecommendationCardProps) {
  const config = typeConfig[type];
  const Icon = config.icon;

  const impactBadge = {
    high: 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-100',
    medium: 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-100',
    low: 'bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-100',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02, translateY: -5 }}
      transition={{ duration: 0.3 }}
    >
      <div
        className={`bg-gradient-to-br ${config.bgColor} border-2 ${config.borderColor} rounded-xl p-6 cursor-pointer transition-all hover:shadow-lg`}
      >
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0">
            <Icon className={`w-6 h-6 ${config.titleColor}`} />
          </div>
          <div className="flex-1">
            <div className="flex items-start justify-between gap-2 mb-2">
              <h3 className={`font-semibold text-lg ${config.titleColor}`}>
                {config.emoji} {title}
              </h3>
              <span className={`px-2 py-1 rounded-full text-xs font-semibold ${impactBadge[impact]}`}>
                {impact === 'high' ? 'Alto' : impact === 'medium' ? 'Medio' : 'Bajo'}
              </span>
            </div>
            <p className={`text-sm ${config.textColor} mb-3`}>
              {description}
            </p>
            {action && (
              <button className={`text-sm font-semibold ${config.titleColor} hover:underline`}>
                → {action}
              </button>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
