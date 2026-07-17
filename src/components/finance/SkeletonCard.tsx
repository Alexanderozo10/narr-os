'use client';

import { motion } from 'framer-motion';

interface SkeletonCardProps {
  count?: number;
  type?: 'metric' | 'list' | 'chart';
}

export function SkeletonCard({ count = 3, type = 'metric' }: SkeletonCardProps) {
  return (
    <div className="space-y-4">
      {Array.from({ length: count }).map((_, i) => (
        <motion.div
          key={i}
          animate={{ opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="rounded-lg bg-gray-200 dark:bg-slate-700"
          style={{
            height: type === 'metric' ? '140px' : type === 'chart' ? '300px' : '60px',
          }}
        />
      ))}
    </div>
  );
}
