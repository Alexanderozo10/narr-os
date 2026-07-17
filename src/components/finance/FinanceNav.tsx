'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Plus, FileText, Target, Wallet } from 'lucide-react';

interface FinanceNavProps {
  currentPage?: 'dashboard' | 'history' | 'goals';
  showNewButtons?: boolean;
  onNewMovement?: () => void;
  onNewGoal?: () => void;
}

export function FinanceNav({
  currentPage = 'dashboard',
  showNewButtons = true,
  onNewMovement,
  onNewGoal,
}: FinanceNavProps) {
  return (
    <div className="flex flex-col gap-3">
      {/* New Item Buttons */}
      {showNewButtons && (
        <div className="flex gap-3 flex-wrap">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onNewMovement}
            className="px-6 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-bold rounded-2xl hover:from-blue-700 hover:to-cyan-700 shadow-xl flex items-center gap-2 text-lg h-fit"
          >
            <Plus size={24} />
            Movimiento
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onNewGoal}
            className="px-6 py-4 bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-bold rounded-2xl hover:from-cyan-700 hover:to-blue-700 shadow-xl flex items-center gap-2 text-lg h-fit"
          >
            <Plus size={24} />
            Meta
          </motion.button>
        </div>
      )}

      {/* Navigation Buttons */}
      <div className="flex gap-3 flex-wrap">
        <Link href="/dashboard/finance">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`px-6 py-4 font-bold rounded-2xl shadow-xl flex items-center gap-2 text-lg h-fit transition-all ${
              currentPage === 'dashboard'
                ? 'bg-gradient-to-r from-green-600 to-emerald-600 text-white hover:from-green-700 hover:to-emerald-700'
                : 'bg-white dark:bg-slate-800 text-green-600 dark:text-green-400 border-2 border-green-600 dark:border-green-400 hover:bg-green-50 dark:hover:bg-slate-700'
            }`}
          >
            <Wallet size={24} />
            Finanzas
          </motion.button>
        </Link>

        <Link href="/dashboard/finance/history">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`px-6 py-4 font-bold rounded-2xl shadow-xl flex items-center gap-2 text-lg h-fit transition-all ${
              currentPage === 'history'
                ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white hover:from-purple-700 hover:to-indigo-700'
                : 'bg-white dark:bg-slate-800 text-purple-600 dark:text-purple-400 border-2 border-purple-600 dark:border-purple-400 hover:bg-purple-50 dark:hover:bg-slate-700'
            }`}
          >
            <FileText size={24} />
            Historial
          </motion.button>
        </Link>

        <Link href="/dashboard/finance/goals">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`px-6 py-4 font-bold rounded-2xl shadow-xl flex items-center gap-2 text-lg h-fit transition-all ${
              currentPage === 'goals'
                ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white hover:from-emerald-700 hover:to-teal-700'
                : 'bg-white dark:bg-slate-800 text-emerald-600 dark:text-emerald-400 border-2 border-emerald-600 dark:border-emerald-400 hover:bg-emerald-50 dark:hover:bg-slate-700'
            }`}
          >
            <Target size={24} />
            Metas
          </motion.button>
        </Link>
      </div>
    </div>
  );
}
