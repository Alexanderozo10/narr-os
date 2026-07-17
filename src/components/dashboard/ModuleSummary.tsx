/**
 * @file ModuleSummary.tsx
 * @description Componente genérico de resumen para cualquier módulo del dashboard
 * Reutilizable para CRM, Universidad, etc.
 */

'use client';

import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { ANIMATION } from '@/constants/theme';

export interface ModuleSummaryItem {
  id: string;
  title: string;
  value: string | number;
  color?: 'success' | 'warning' | 'error' | 'primary' | 'secondary';
  icon?: string;
  metadata?: string;
}

export interface ModuleSummaryProps {
  title: string;
  icon: string;
  description?: string;
  stats?: {
    label: string;
    value: string | number;
    color?: 'success' | 'warning' | 'error' | 'primary';
  }[];
  items?: ModuleSummaryItem[];
  actionLink?: string;
  actionLabel?: string;
  variant?: 'compact' | 'expanded';
  isLoading?: boolean;
  children?: ReactNode;
}

const getBadgeColor = (color?: string) => {
  const colorMap: Record<string, any> = {
    success: 'success',
    warning: 'warning',
    error: 'error',
    primary: 'primary',
    secondary: 'secondary',
  };
  return colorMap[color || 'primary'] as any;
};

export function ModuleSummary({
  title,
  icon,
  description,
  stats,
  items,
  actionLink,
  actionLabel,
  variant = 'compact',
  isLoading = false,
  children,
}: ModuleSummaryProps) {
  const gradientMap: Record<string, string> = {
    finanzas: 'from-success-50 to-success-100 dark:from-success-900/20 dark:to-success-800/10',
    tareas: 'from-primary-50 to-primary-100 dark:from-primary-900/20 dark:to-primary-800/10',
    hábitos: 'from-warning-50 to-warning-100 dark:from-warning-900/20 dark:to-warning-800/10',
    crm: 'from-secondary-50 to-secondary-100 dark:from-secondary-900/20 dark:to-secondary-800/10',
    universidad: 'from-info-50 to-info-100 dark:from-info-900/20 dark:to-info-800/10',
  };

  const gradient = gradientMap[title.toLowerCase()] ||
    'from-slate-50 to-slate-100 dark:from-slate-900/20 dark:to-slate-800/10';

  if (variant === 'compact') {
    return (
      <motion.div variants={ANIMATION.staggerItem}>
        <Card className="p-6 h-full">
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
            <span>{icon}</span> {title}
          </h2>

          {isLoading ? (
            <div className="animate-pulse space-y-3">
              <div className="h-8 bg-slate-200 dark:bg-slate-700 rounded w-24" />
              <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-32" />
            </div>
          ) : (
            <>
              {/* Stats Grid */}
              {stats && stats.length > 0 && (
                <div className="grid grid-cols-2 gap-3 mb-4">
                  {stats.map((stat, idx) => (
                    <div key={idx} className="text-center">
                      <div className={`text-2xl font-bold ${
                        stat.color === 'success' ? 'text-success-600 dark:text-success-400' :
                        stat.color === 'warning' ? 'text-warning-600 dark:text-warning-400' :
                        stat.color === 'error' ? 'text-error-600 dark:text-error-400' :
                        'text-primary-600 dark:text-primary-400'
                      }`}>
                        {stat.value}
                      </div>
                      <div className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Items List */}
              {items && items.length > 0 && (
                <div className="space-y-2 mb-4">
                  {items.slice(0, 3).map((item) => (
                    <div
                      key={item.id}
                      className="flex justify-between items-center p-2 bg-slate-50 dark:bg-slate-800 rounded"
                    >
                      <div className="flex items-center gap-2">
                        {item.icon && <span className="text-lg">{item.icon}</span>}
                        <span className="text-sm font-medium text-slate-900 dark:text-white">
                          {item.title}
                        </span>
                      </div>
                      <Badge
                        variant={getBadgeColor(item.color)}
                        size="xs"
                      >
                        {item.value}
                      </Badge>
                    </div>
                  ))}
                </div>
              )}

              {/* Children */}
              {children}

              {/* Action Button */}
              {actionLink && (
                <Link href={actionLink}>
                  <button className="w-full mt-4 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-medium transition">
                    {actionLabel || 'Ver Detalles'} →
                  </button>
                </Link>
              )}
            </>
          )}
        </Card>
      </motion.div>
    );
  }

  // Versión expandida
  return (
    <motion.div variants={ANIMATION.staggerItem}>
      <Card className={`p-6 bg-gradient-to-br ${gradient}`}>
        <div className="flex justify-between items-start mb-6">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <span>{icon}</span> {title}
          </h2>
          {actionLink && (
            <Link href={actionLink}>
              <button className="text-primary-600 dark:text-primary-400 hover:underline text-sm font-medium">
                Ver más →
              </button>
            </Link>
          )}
        </div>

        {isLoading ? (
          <div className="animate-pulse space-y-4">
            <div className="grid grid-cols-2 gap-4">
              {[...Array(2)].map((_, i) => (
                <div key={i} className="h-24 bg-slate-200 dark:bg-slate-700 rounded" />
              ))}
            </div>
          </div>
        ) : (
          <>
            {/* Stats Grid */}
            {stats && stats.length > 0 && (
              <div className={`grid gap-4 mb-6 ${
                stats.length === 2
                  ? 'grid-cols-2'
                  : stats.length === 3
                  ? 'grid-cols-3'
                  : 'grid-cols-4'
              }`}>
                {stats.map((stat, idx) => (
                  <div
                    key={idx}
                    className="bg-white dark:bg-slate-800 p-4 rounded-lg"
                  >
                    <div className="text-sm text-slate-600 dark:text-slate-400 font-medium mb-1">
                      {stat.label}
                    </div>
                    <div className={`text-3xl font-bold ${
                      stat.color === 'success' ? 'text-success-600 dark:text-success-400' :
                      stat.color === 'warning' ? 'text-warning-600 dark:text-warning-400' :
                      stat.color === 'error' ? 'text-error-600 dark:text-error-400' :
                      'text-primary-600 dark:text-primary-400'
                    }`}>
                      {stat.value}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Description */}
            {description && (
              <p className="text-slate-700 dark:text-slate-300 mb-6">
                {description}
              </p>
            )}

            {/* Items List */}
            {items && items.length > 0 && (
              <div className="space-y-3 mb-6">
                {items.map((item) => (
                  <motion.div
                    key={item.id}
                    className="bg-white dark:bg-slate-800 p-4 rounded-lg flex justify-between items-center hover:shadow-md transition"
                    whileHover={{ x: 4 }}
                  >
                    <div className="flex items-center gap-3">
                      {item.icon && <span className="text-2xl">{item.icon}</span>}
                      <div>
                        <div className="font-medium text-slate-900 dark:text-white">
                          {item.title}
                        </div>
                        {item.metadata && (
                          <div className="text-sm text-slate-600 dark:text-slate-400">
                            {item.metadata}
                          </div>
                        )}
                      </div>
                    </div>
                    <Badge
                      variant={getBadgeColor(item.color)}
                      size="md"
                    >
                      {item.value}
                    </Badge>
                  </motion.div>
                ))}
              </div>
            )}

            {/* Children */}
            {children}

            {/* Action Button */}
            {actionLink && (
              <Link href={actionLink}>
                <button className="w-full px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-medium transition">
                  {actionLabel || 'Ver Más Detalles'} →
                </button>
              </Link>
            )}
          </>
        )}
      </Card>
    </motion.div>
  );
}
