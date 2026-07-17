'use client';

import { motion } from 'framer-motion';

interface SkeletonProps {
  className?: string;
  variant?: 'text' | 'circular' | 'rectangular';
  width?: string;
  height?: string;
}

/**
 * Loading skeleton with shimmer animation
 */
export const Skeleton = ({
  className = 'w-full h-12',
  variant = 'rectangular',
  width,
  height,
}: SkeletonProps) => {
  const variantClasses = {
    text: 'rounded-md',
    circular: 'rounded-full',
    rectangular: 'rounded-lg',
  };

  const sizeClasses = width && height ? `w-[${width}] h-[${height}]` : className;

  return (
    <motion.div
      className={`bg-gradient-to-r from-slate-200 to-slate-100 dark:from-slate-700 dark:to-slate-600 ${variantClasses[variant]} ${sizeClasses}`}
      animate={{
        backgroundPosition: ['0% 0%', '100% 0%'],
        opacity: [0.6, 1, 0.6],
      }}
      transition={{
        duration: 1.5,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    />
  );
};

export default Skeleton;
