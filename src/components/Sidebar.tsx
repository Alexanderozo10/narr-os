'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  CheckSquare,
  Zap,
  DollarSign,
  Users,
  BookOpen,
  LogOut,
  Calendar,
  FileText,
  Sparkles,
  Trophy,
} from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';

const menuItems = [
  {
    label: 'Dashboard',
    icon: LayoutDashboard,
    href: '/dashboard',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    label: 'Tareas',
    icon: CheckSquare,
    href: '/dashboard/tasks',
    color: 'from-green-500 to-emerald-500',
  },
  {
    label: 'Hábitos',
    icon: Zap,
    href: '/dashboard/habits',
    color: 'from-yellow-500 to-orange-500',
  },
  {
    label: 'Finanzas',
    icon: DollarSign,
    href: '/dashboard/finances',
    color: 'from-purple-500 to-pink-500',
  },
  {
    label: 'CRM',
    icon: Users,
    href: '/dashboard/crm',
    color: 'from-red-500 to-rose-500',
  },
  {
    label: 'Universidad',
    icon: BookOpen,
    href: '/dashboard/university',
    color: 'from-indigo-500 to-blue-500',
  },
  {
    label: 'Calendario',
    icon: Calendar,
    href: '/dashboard/calendar',
    color: 'from-teal-500 to-cyan-500',
  },
  {
    label: 'Knowledge Hub',
    icon: FileText,
    href: '/dashboard/documents',
    color: 'from-orange-500 to-amber-500',
  },
  {
    label: 'IA',
    icon: Sparkles,
    href: '/dashboard/ai',
    color: 'from-violet-500 to-purple-500',
  },
  {
    label: 'Gamificación',
    icon: Trophy,
    href: '/dashboard/gamification',
    color: 'from-yellow-500 to-orange-500',
  },
];

export function Sidebar() {
  const pathname = usePathname();
  const { user, signOut } = useAuth();

  return (
    <motion.div
      initial={{ x: -256 }}
      animate={{ x: 0 }}
      className="fixed left-0 top-0 h-screen w-64 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 border-r border-slate-700/50 flex flex-col"
    >
      {/* Logo */}
      <div className="p-6 border-b border-slate-700/50">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="flex items-center gap-3"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
            <span className="text-white font-bold text-lg">N</span>
          </div>
          <div>
            <h2 className="text-white font-bold">NARR OS</h2>
            <p className="text-xs text-slate-400">Sistema Personal</p>
          </div>
        </motion.div>
      </div>

      {/* Menu Items */}
      <nav className="flex-1 overflow-y-auto p-4 space-y-2">
        {menuItems.map((item, index) => {
          const Icon = item.icon;
          const isActive = pathname === item.href || pathname.startsWith(item.href + '/');

          return (
            <motion.div
              key={item.href}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.05 * (index + 1) }}
            >
              <Link href={item.href}>
                <motion.div
                  whileHover={{ x: 4 }}
                  whileTap={{ scale: 0.96 }}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                    isActive
                      ? `bg-gradient-to-r ${item.color} text-white shadow-lg`
                      : 'text-slate-300 hover:bg-slate-700/50'
                  }`}
                >
                  <Icon className="w-5 h-5 flex-shrink-0" />
                  <span className="text-sm font-medium truncate">{item.label}</span>
                </motion.div>
              </Link>
            </motion.div>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="border-t border-slate-700/50 p-4 space-y-3">
        {user && (
          <div className="px-4 py-2 bg-slate-700/30 rounded-lg">
            <p className="text-xs text-slate-400">Usuario</p>
            <p className="text-sm text-white truncate font-medium">{user.email}</p>
          </div>
        )}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => signOut()}
          className="w-full flex items-center gap-2 px-4 py-2 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500/30 transition-colors text-sm font-medium"
        >
          <LogOut className="w-4 h-4" />
          Cerrar Sesión
        </motion.button>
      </div>
    </motion.div>
  );
}
