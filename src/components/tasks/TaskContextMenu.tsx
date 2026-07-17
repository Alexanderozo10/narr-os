'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Copy, Move, Archive, Trash2, Edit2 } from 'lucide-react';
import { cn } from '@/lib/cn';

interface TaskContextMenuProps {
  taskId: string;
  isOpen: boolean;
  position?: { x: number; y: number };
  onClose: () => void;
  onEdit?: (taskId: string) => void;
  onDuplicate?: (taskId: string) => void;
  onMove?: (taskId: string) => void;
  onArchive?: (taskId: string) => void;
  onDelete?: (taskId: string) => void;
}

/**
 * TaskContextMenu Component
 * Menú contextual elegante para acciones de tareas
 * - Editar
 * - Duplicar
 * - Mover
 * - Archivar
 * - Eliminar
 */
export const TaskContextMenu = ({
  taskId,
  isOpen,
  position = { x: 0, y: 0 },
  onClose,
  onEdit,
  onDuplicate,
  onMove,
  onArchive,
  onDelete,
}: TaskContextMenuProps) => {
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        onClose();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen, onClose]);

  const menuItems = [
    {
      icon: <Edit2 size={16} />,
      label: 'Editar',
      action: () => {
        onEdit?.(taskId);
        onClose();
      },
      className: 'text-blue-600 dark:text-blue-400',
    },
    {
      icon: <Copy size={16} />,
      label: 'Duplicar',
      action: () => {
        onDuplicate?.(taskId);
        onClose();
      },
      className: 'text-purple-600 dark:text-purple-400',
    },
    {
      icon: <Move size={16} />,
      label: 'Mover',
      action: () => {
        onMove?.(taskId);
        onClose();
      },
      className: 'text-amber-600 dark:text-amber-400',
    },
    {
      icon: <Archive size={16} />,
      label: 'Archivar',
      action: () => {
        onArchive?.(taskId);
        onClose();
      },
      className: 'text-slate-600 dark:text-slate-400',
    },
    {
      icon: <Trash2 size={16} />,
      label: 'Eliminar',
      action: () => {
        if (window.confirm('¿Eliminar esta tarea?')) {
          onDelete?.(taskId);
        }
        onClose();
      },
      className: 'text-red-600 dark:text-red-400',
    },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          ref={menuRef}
          initial={{ opacity: 0, scale: 0.95, y: -10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -10 }}
          transition={{ duration: 0.15 }}
          className="fixed z-50 rounded-lg border border-gray-200 bg-white p-1 shadow-lg dark:border-slate-700 dark:bg-slate-800"
          style={{
            left: `${position.x}px`,
            top: `${position.y}px`,
          }}
        >
          {menuItems.map((item, index) => (
            <motion.button
              key={item.label}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              onClick={item.action}
              className={cn(
                'flex w-full items-center gap-3 rounded px-3 py-2 text-sm font-medium transition-all duration-150',
                'hover:bg-gray-100 dark:hover:bg-slate-700',
                item.className
              )}
            >
              {item.icon}
              <span>{item.label}</span>
            </motion.button>
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default TaskContextMenu;
