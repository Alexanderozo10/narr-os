/**
 * @file Sidebar.tsx
 * @description Sidebar navegable del dashboard con menú colapsable.
 */

'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Home,
  CheckSquare,
  Zap,
  Calendar,
  DollarSign,
  Users,
  BookOpen,
  FileText,
  Sparkles,
  Trophy,
  Bell,
  Settings,
  User,
  ChevronLeft,
  ChevronRight,
  LogOut,
} from 'lucide-react';
import { useSidebar } from '@/hooks/useSidebar';
import { useAuth } from '@/hooks/useAuth';
import { cn } from '@/lib/cn';
import { UserAvatar } from '@/components/dashboard/UserAvatar';

interface SidebarItem {
  label: string;
  icon: React.ReactNode;
  href: string;
  badge?: number;
  activeColor?: string;
}

const mainItems: SidebarItem[] = [
  { label: 'Dashboard', icon: <Home size={20} />, href: '/dashboard', activeColor: 'bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400' },
  { label: 'Tareas', icon: <CheckSquare size={20} />, href: '/dashboard/tasks', activeColor: 'bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-400' },
  { label: 'Hábitos', icon: <Zap size={20} />, href: '/dashboard/habits', activeColor: 'bg-yellow-100 dark:bg-yellow-900 text-yellow-600 dark:text-yellow-400' },
  { label: 'Calendario', icon: <Calendar size={20} />, href: '/dashboard/calendar', activeColor: 'bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-400' },
  { label: 'Finanzas', icon: <DollarSign size={20} />, href: '/dashboard/finance', activeColor: 'bg-emerald-100 dark:bg-emerald-900 text-emerald-600 dark:text-emerald-400' },
  { label: 'CRM', icon: <Users size={20} />, href: '/dashboard/crm', activeColor: 'bg-pink-100 dark:bg-pink-900 text-pink-600 dark:text-pink-400' },
  { label: 'Universidad', icon: <BookOpen size={20} />, href: '/dashboard/university', activeColor: 'bg-indigo-100 dark:bg-indigo-900 text-indigo-600 dark:text-indigo-400' },
  { label: 'Knowledge Hub', icon: <FileText size={20} />, href: '/dashboard/documents', activeColor: 'bg-cyan-100 dark:bg-cyan-900 text-cyan-600 dark:text-cyan-400' },
  { label: 'IA', icon: <Sparkles size={20} />, href: '/dashboard/ai', activeColor: 'bg-violet-100 dark:bg-violet-900 text-violet-600 dark:text-violet-400' },
  { label: 'Gamificación', icon: <Trophy size={20} />, href: '/dashboard/gamification', activeColor: 'bg-orange-100 dark:bg-orange-900 text-orange-600 dark:text-orange-400' },
];

const secondaryItems: SidebarItem[] = [
  { label: 'Configuración', icon: <Settings size={20} />, href: '/settings' },
  { label: 'Perfil', icon: <User size={20} />, href: '/profile' },
];

/**
 * Sidebar - Navegación lateral del dashboard
 * Colapsable y responsive
 */
export function Sidebar() {
  const pathname = usePathname();
  const { isCollapsed, toggleCollapse } = useSidebar();
  const { signOut, user } = useAuth();

  const isActive = (href: string) => {
    return pathname === href || pathname.startsWith(href + '/');
  };

  const SidebarItemComponent = ({ item }: { item: SidebarItem }) => (
    <Link href={item.href}>
      <motion.div
        whileHover={{ x: isCollapsed ? 0 : 4 }}
        className={cn(
          'flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 relative',
          isActive(item.href)
            ? cn(item.activeColor, 'font-semibold')
            : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-700'
        )}
        title={isCollapsed ? item.label : ''}
      >
        <div className="flex items-center justify-center flex-shrink-0">{item.icon}</div>
        {!isCollapsed && (
          <>
            <span className="text-sm flex-1">{item.label}</span>
            {item.badge && (
              <span className="text-xs bg-red-500 text-white rounded-full px-2 py-0.5 font-semibold">
                {item.badge}
              </span>
            )}
          </>
        )}
      </motion.div>
    </Link>
  );

  return (
    <motion.aside
      animate={{ width: isCollapsed ? 80 : 280 }}
      transition={{ duration: 0.3 }}
      className={cn(
        'fixed left-0 top-0 h-screen z-40 bg-white dark:bg-slate-800 border-r border-gray-200 dark:border-slate-700',
        'flex flex-col overflow-hidden'
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between h-16 px-4 border-b border-gray-200 dark:border-slate-700">
        {!isCollapsed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="font-bold text-lg bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent"
          >
            NARR OS
          </motion.div>
        )}
        <button
          onClick={toggleCollapse}
          className="p-2 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg transition-colors ml-auto"
        >
          {isCollapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
        </button>
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-2">
        {mainItems.map((item) => (
          <SidebarItemComponent key={item.href} item={item} />
        ))}

        {/* Separator */}
        <div className="my-2 h-px bg-gray-200 dark:bg-slate-700" />

        {/* Secondary Items */}
        {secondaryItems.map((item) => (
          <SidebarItemComponent key={item.href} item={item} />
        ))}
      </nav>

      {/* User Section */}
      <div className="p-4 border-t border-gray-200 dark:border-slate-700 space-y-2">
        {!isCollapsed && (
          <div className="flex items-center gap-2">
            <UserAvatar size="sm" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 dark:text-white truncate">Usuario</p>
              <p className="text-xs text-gray-600 dark:text-gray-400 truncate">{user?.email || 'usuario@email.com'}</p>
            </div>
          </div>
        )}

        <button
          onClick={() => signOut()}
          className={cn(
            'w-full flex items-center gap-2 px-3 py-2 rounded-lg text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950 transition-colors',
            isCollapsed && 'justify-center'
          )}
          title={isCollapsed ? 'Logout' : ''}
        >
          <LogOut size={18} />
          {!isCollapsed && <span className="text-sm">Cerrar sesión</span>}
        </button>
      </div>
    </motion.aside>
  );
}
