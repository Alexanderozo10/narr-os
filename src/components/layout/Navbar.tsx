/**
 * @file Navbar.tsx
 * @description Barra navegadora superior con controles globales.
 */

'use client';

import { useState } from 'react';
import { useTheme } from 'next-themes';
import { Moon, Sun, Menu, X, Bell } from 'lucide-react';
import { useSidebar } from '@/hooks/useSidebar';
import { SearchBar } from '@/components/dashboard/SearchBar';
import { NotificationBellSimple } from '@/components/notifications/NotificationBellSimple';
import { UserAvatar } from '@/components/dashboard/UserAvatar';
import { motion } from 'framer-motion';
import { useAuth } from '@/hooks/useAuth';
import Link from 'next/link';

/**
 * Navbar - Barra superior del dashboard
 */
export function Navbar() {
  const { theme, setTheme } = useTheme();
  const { toggleCollapse, isCollapsed } = useSidebar();
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const { user } = useAuth();

  return (
    <nav className="fixed top-0 right-0 left-80 h-16 bg-white dark:bg-slate-800 border-b border-gray-200 dark:border-slate-700 z-30 transition-all duration-300"
      style={{
        left: isCollapsed ? 80 : 280,
      }}
    >
      <div className="h-full flex items-center justify-between px-6">
        {/* Left - Menu Toggle & Search */}
        <div className="flex items-center gap-4 flex-1">
          <button
            onClick={toggleCollapse}
            className="p-2 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg transition-colors md:hidden"
          >
            {isCollapsed ? <Menu size={20} /> : <X size={20} />}
          </button>
          <SearchBar />
        </div>

        {/* Right - Controls */}
        <div className="flex items-center gap-2">
          {/* Theme Toggle */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="p-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
            title="Toggle tema"
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </motion.button>

          {/* Notifications */}
          <NotificationBellSimple />

          {/* User Menu */}
          <div className="relative">
            <UserAvatar size="md" onClick={() => setUserMenuOpen(!userMenuOpen)} />

            {userMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-800 rounded-lg shadow-lg border border-gray-200 dark:border-slate-700"
              >
                <div className="p-4 border-b border-gray-200 dark:border-slate-700">
                  <p className="text-sm font-semibold text-gray-900 dark:text-white">{user?.email}</p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">Usuario</p>
                </div>
                <div className="p-2 space-y-1">
                  <Link
                    href="/dashboard/profile"
                    className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-700 rounded transition-colors"
                  >
                    Perfil
                  </Link>
                  <Link
                    href="/dashboard/settings"
                    className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-700 rounded transition-colors"
                  >
                    Configuración
                  </Link>
                  <button className="w-full text-left px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950 rounded transition-colors">
                    Cerrar sesión
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
