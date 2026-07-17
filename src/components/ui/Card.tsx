'use client';

import { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  animated?: boolean;
  delay?: number;
}

/**
 * Unified Card component - base for all dashboard cards
 * Provides consistent styling, hover effects, and animations
 */
export const Card = ({
  children,
  className = '',
  hover = false,
  animated = false,
  delay = 0,
}: CardProps) => {
  const baseClasses =
    'bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 shadow-md transition-all duration-250';

  const hoverClasses = hover ? 'hover:shadow-lg dark:hover:shadow-2xl hover:-translate-y-1' : '';

  const variants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.3,
        delay,
      },
    },
  };

  if (animated) {
    return (
      <motion.div initial="hidden" animate="visible" variants={variants} className={`${baseClasses} ${hoverClasses} ${className}`}>
        {children}
      </motion.div>
    );
  }

  return <div className={`${baseClasses} ${hoverClasses} ${className}`}>{children}</div>;
};

export default Card;
