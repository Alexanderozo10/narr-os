/**
 * @file QuickActionsSection.tsx
 * @description Sección de Acciones Rápidas - Botones flotantes de acceso directo
 * Nueva tarea, nuevo hábito, nuevo evento, nuevo gasto, nuevo ingreso, cliente, nota
 */

'use client';

import { motion } from 'framer-motion';
import {
  Plus,
  CheckSquare,
  Zap,
  Calendar,
  DollarSign,
  TrendingUp,
  Users,
  FileText,
} from 'lucide-react';

interface QuickAction {
  id: string;
  label: string;
  icon: React.ReactNode;
  color: string;
  href: string;
  description?: string;
}

interface QuickActionsSectionProps {
  actions?: QuickAction[];
}

const DEFAULT_ACTIONS: QuickAction[] = [
  {
    id: 'new-task',
    label: 'Nueva Tarea',
    icon: <CheckSquare className="w-5 h-5" />,
    color: 'from-blue-500/20 to-blue-400/20 border-blue-400/40 hover:from-blue-500/30 hover:to-blue-400/30',
    href: '/dashboard/tasks?action=new',
    description: 'Crear una nueva tarea',
  },
  {
    id: 'new-habit',
    label: 'Nuevo Hábito',
    icon: <Zap className="w-5 h-5" />,
    color: 'from-purple-500/20 to-purple-400/20 border-purple-400/40 hover:from-purple-500/30 hover:to-purple-400/30',
    href: '/dashboard/habits?action=new',
    description: 'Crear un nuevo hábito',
  },
  {
    id: 'new-event',
    label: 'Nuevo Evento',
    icon: <Calendar className="w-5 h-5" />,
    color: 'from-cyan-500/20 to-cyan-400/20 border-cyan-400/40 hover:from-cyan-500/30 hover:to-cyan-400/30',
    href: '/dashboard/calendar?action=new',
    description: 'Crear un nuevo evento',
  },
  {
    id: 'new-expense',
    label: 'Nuevo Gasto',
    icon: <DollarSign className="w-5 h-5" />,
    color: 'from-orange-500/20 to-orange-400/20 border-orange-400/40 hover:from-orange-500/30 hover:to-orange-400/30',
    href: '/dashboard/finance?action=expense',
    description: 'Registrar un gasto',
  },
  {
    id: 'new-income',
    label: 'Nuevo Ingreso',
    icon: <TrendingUp className="w-5 h-5" />,
    color: 'from-green-500/20 to-green-400/20 border-green-400/40 hover:from-green-500/30 hover:to-green-400/30',
    href: '/dashboard/finance?action=income',
    description: 'Registrar un ingreso',
  },
  {
    id: 'new-client',
    label: 'Nuevo Cliente',
    icon: <Users className="w-5 h-5" />,
    color: 'from-pink-500/20 to-pink-400/20 border-pink-400/40 hover:from-pink-500/30 hover:to-pink-400/30',
    href: '/dashboard/crm?action=new',
    description: 'Agregar un cliente',
  },
  {
    id: 'new-note',
    label: 'Nueva Nota',
    icon: <FileText className="w-5 h-5" />,
    color: 'from-indigo-500/20 to-indigo-400/20 border-indigo-400/40 hover:from-indigo-500/30 hover:to-indigo-400/30',
    href: '/dashboard/knowledge-hub?action=new',
    description: 'Crear una nueva nota',
  },
];

export function QuickActionsSection({
  actions = DEFAULT_ACTIONS,
}: QuickActionsSectionProps) {
  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { type: 'spring', stiffness: 100, damping: 15 },
    },
  };

  return (
    <motion.div variants={containerVariants} className="space-y-4">
      {/* Header */}
      <div className="flex items-center gap-2">
        <Plus className="w-5 h-5 text-primary" />
        <h3 className="text-lg font-bold text-foreground">Acciones Rápidas</h3>
      </div>

      {/* Actions Grid */}
      <motion.div
        className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3"
        variants={containerVariants}
      >
        {actions.map((action) => (
          <motion.a
            key={action.id}
            href={action.href}
            variants={itemVariants}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className={`group relative bg-gradient-to-br ${action.color} border-2 backdrop-blur-sm rounded-lg p-3 text-center transition-all`}
            title={action.description}
          >
            <div className="flex flex-col items-center gap-2">
              <div className="text-foreground group-hover:scale-110 transition-transform">
                {action.icon}
              </div>
              <span className="text-xs font-semibold text-foreground whitespace-nowrap truncate w-full">
                {action.label}
              </span>
            </div>

            {/* Tooltip */}
            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-slate-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
              {action.description}
            </div>
          </motion.a>
        ))}
      </motion.div>
    </motion.div>
  );
}
