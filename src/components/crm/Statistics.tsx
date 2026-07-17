/**
 * @file Statistics.tsx
 * @description Statistics and analytics for CRM
 */

'use client';

import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/Card';
import { CRMStats, CRMPipelineStats } from '@/types/crm';

interface StatisticsProps {
  stats?: CRMStats;
  pipelineStats?: CRMPipelineStats;
  isLoading?: boolean;
}

export function Statistics({ stats, pipelineStats, isLoading = false }: StatisticsProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 100, damping: 15 },
    },
  };

  const clientsByCity = useMemo(() => {
    if (!stats?.clients_by_city) return [];
    return Object.entries(stats.clients_by_city)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 5);
  }, [stats?.clients_by_city]);

  const totalPipelineValue = useMemo(() => {
    if (!pipelineStats) return 0;
    return Object.values(pipelineStats).reduce((sum: number, val: any) => {
      if (typeof val === 'number') return sum + val;
      return sum;
    }, 0);
  }, [pipelineStats]);

  if (isLoading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <Card key={i} className="h-48 bg-slate-100 dark:bg-slate-800 animate-pulse" />
        ))}
      </div>
    );
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Key Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <motion.div variants={itemVariants}>
          <Card className="p-6 bg-gradient-to-br from-blue-500/10 to-blue-600/10">
            <p className="text-sm font-medium text-slate-600 dark:text-slate-400 mb-2">
              Conversion Rate
            </p>
            <p className="text-3xl font-bold text-slate-900 dark:text-white">
              {stats?.conversion_rate || 0}%
            </p>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Card className="p-6 bg-gradient-to-br from-emerald-500/10 to-emerald-600/10">
            <p className="text-sm font-medium text-slate-600 dark:text-slate-400 mb-2">
              Closed Sales
            </p>
            <p className="text-3xl font-bold text-slate-900 dark:text-white">
              {stats?.closed_sales || 0}
            </p>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Card className="p-6 bg-gradient-to-br from-amber-500/10 to-amber-600/10">
            <p className="text-sm font-medium text-slate-600 dark:text-slate-400 mb-2">
              Active Opportunities
            </p>
            <p className="text-3xl font-bold text-slate-900 dark:text-white">
              {stats?.active_opportunities || 0}
            </p>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Card className="p-6 bg-gradient-to-br from-purple-500/10 to-purple-600/10">
            <p className="text-sm font-medium text-slate-600 dark:text-slate-400 mb-2">
              Expected Revenue
            </p>
            <p className="text-3xl font-bold text-slate-900 dark:text-white">
              ${(stats?.expected_revenue || 0).toLocaleString()}
            </p>
          </Card>
        </motion.div>
      </div>

      {/* Clients by City */}
      {clientsByCity.length > 0 && (
        <motion.div variants={itemVariants}>
          <Card className="p-6 bg-white dark:bg-slate-800">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
              Clients by City
            </h3>
            <div className="space-y-3">
              {clientsByCity.map(([city, count], index) => (
                <div key={city} className="flex items-center gap-4">
                  <div className="flex-1">
                    <p className="text-sm font-medium text-slate-900 dark:text-white">
                      {city}
                    </p>
                  </div>
                  <div className="flex-shrink-0 w-40">
                    <div className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{
                          width: `${(count / (Math.max(...clientsByCity.map(([, c]) => c)) || 1)) * 100}%`,
                        }}
                        transition={{ delay: index * 0.1, duration: 0.8 }}
                        className="h-full bg-primary rounded-full"
                      />
                    </div>
                  </div>
                  <div className="flex-shrink-0 w-12 text-right">
                    <p className="text-sm font-medium text-slate-900 dark:text-white">
                      {count}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>
      )}

      {/* Pipeline Status */}
      {pipelineStats && (
        <motion.div variants={itemVariants}>
          <Card className="p-6 bg-white dark:bg-slate-800">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
              Pipeline Status
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-4">
              {[
                { label: 'Prospect', key: 'prospect' },
                { label: 'Contacted', key: 'contacted' },
                { label: 'Meeting', key: 'meeting' },
                { label: 'Proposal', key: 'proposal' },
                { label: 'Negotiation', key: 'negotiation' },
                { label: 'Won', key: 'won' },
                { label: 'Lost', key: 'lost' },
              ].map((stage) => (
                <div
                  key={stage.key}
                  className="text-center p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg"
                >
                  <p className="text-2xl font-bold text-slate-900 dark:text-white mb-1">
                    {pipelineStats[stage.key as keyof CRMPipelineStats] || 0}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    {stage.label}
                  </p>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>
      )}
    </motion.div>
  );
}
