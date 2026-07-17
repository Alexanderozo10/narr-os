/**
 * @file DashboardCard.tsx
 * @description Tarjeta reutilizable para el dashboard con estilos consistentes.
 * Base para todos los widgets del dashboard.
 */

'use client';

import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/cn';

interface DashboardCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  onClick?: () => void;
  variant?: 'default' | 'glass' | 'gradient';
}

/**
 * DashboardCard - Componente base para tarjetas del dashboard
 *
 * @param variant - 'default': fondo sólido, 'glass': glassmorphism, 'gradient': gradiente
 * @param hover - Si true, añade efecto hover
 */
export function DashboardCard({
  children,
  className,
  hover = false,
  onClick,
  variant = 'default',
}: DashboardCardProps) {
  const variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  const baseStyles = 'rounded-xl p-6 transition-all duration-300';

  const variantStyles = {
    default: 'bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700',
    glass: 'bg-white/10 dark:bg-white/5 backdrop-blur-md border border-white/20 dark:border-white/10',
    gradient: 'bg-gradient-to-br from-primary-50 to-secondary-50 dark:from-primary-950 dark:to-secondary-950 border border-primary-200 dark:border-primary-800',
  };

  const hoverStyles = hover ? 'hover:shadow-lg hover:scale-[1.02] cursor-pointer' : '';

  return (
    <motion.div
      variants={variants}
      initial="hidden"
      animate="visible"
      transition={{ duration: 0.3 }}
      onClick={onClick}
      className={cn(baseStyles, variantStyles[variant], hoverStyles, className)}
    >
      {children}
    </motion.div>
  );
}
