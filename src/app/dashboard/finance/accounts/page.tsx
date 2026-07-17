'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card } from '@/components/ui/Card';
import { AccountCard } from '@/components/finance';
import { ANIMATION } from '@/constants/theme';
import { DUMMY_ACCOUNTS } from '@/constants/finance';
import { Account } from '@/types/finance';
import { Plus, Search } from 'lucide-react';

export default function AccountsPage() {
  const [accounts, setAccounts] = useState<Account[]>(DUMMY_ACCOUNTS as any);
  const [searchQuery, setSearchQuery] = useState('');
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  const totalBalance = accounts.reduce((sum, acc) => sum + acc.balance, 0);

  const filteredAccounts = accounts.filter(acc =>
    acc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    acc.bank?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleDeleteAccount = (accountId: string) => {
    setAccounts(accounts.filter(acc => acc.id !== accountId));
  };

  return (
    <ProtectedRoute>
      <DashboardLayout>
        <motion.div
          className="space-y-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="max-w-7xl mx-auto space-y-8">

            {/* Banner */}
            <motion.div
              className="bg-gradient-to-br from-blue-600 via-blue-500 to-cyan-600 rounded-2xl p-8 md:p-12 shadow-xl"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              whileHover={{ scale: 1.02 }}
            >
              <h1 className="text-4xl md:text-5xl font-bold mb-2 text-white drop-shadow-lg">
                🏦 Mis Cuentas
              </h1>
              <p className="text-lg text-slate-100 drop-shadow-md">
                Gestiona todas tus cuentas financieras en un solo lugar
              </p>
            </motion.div>

            {/* Stats */}
            <motion.div
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
              initial="hidden"
              animate="visible"
              variants={ANIMATION.staggerContainer}
            >
              <motion.div variants={ANIMATION.staggerItem}>
                <Card className="p-6">
                  <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-2">
                    Total de Cuentas
                  </p>
                  <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                    {accounts.length}
                  </p>
                </Card>
              </motion.div>

              <motion.div variants={ANIMATION.staggerItem}>
                <Card className="p-6">
                  <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-2">
                    Balance Total
                  </p>
                  <p className="text-3xl font-bold text-green-600 dark:text-green-400">
                    ${totalBalance.toFixed(2)}
                  </p>
                </Card>
              </motion.div>

              <motion.div variants={ANIMATION.staggerItem}>
                <Card className="p-6">
                  <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-2">
                    Cuentas Activas
                  </p>
                  <p className="text-3xl font-bold text-purple-600 dark:text-purple-400">
                    {accounts.filter(a => a.isActive).length}
                  </p>
                </Card>
              </motion.div>
            </motion.div>

            {/* Controls */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              {/* Search */}
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-3 text-gray-400" size={18} />
                <input
                  type="text"
                  placeholder="Buscar cuenta..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Create Button */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsCreateOpen(true)}
                className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-cyan-600 px-6 py-2 font-semibold text-white hover:from-blue-700 hover:to-cyan-700 transition-all shadow-lg"
              >
                <Plus size={20} />
                Nueva Cuenta
              </motion.button>
            </motion.div>

            {/* Accounts Grid */}
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              initial="hidden"
              animate="visible"
              variants={ANIMATION.staggerContainer}
            >
              <AnimatePresence mode="popLayout">
                {filteredAccounts.map((account, idx) => (
                  <motion.div
                    key={account.id}
                    variants={ANIMATION.staggerItem}
                    exit={{ opacity: 0, scale: 0.95 }}
                  >
                    <AccountCard
                      account={account}
                      onDelete={handleDeleteAccount}
                      currencySymbol="$"
                      showPercentage={(account.balance / totalBalance) * 100}
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>

            {/* Empty State */}
            {filteredAccounts.length === 0 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="rounded-xl border-2 border-dashed border-gray-300 dark:border-slate-600 bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-950 dark:to-cyan-950 p-16 text-center"
              >
                <p className="text-2xl mb-2">🏦</p>
                <p className="text-lg font-semibold text-gray-900 dark:text-white">
                  No hay cuentas
                </p>
                <p className="text-gray-600 dark:text-gray-400 mt-1">
                  Crea tu primera cuenta para comenzar
                </p>
              </motion.div>
            )}

          </div>
        </motion.div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
