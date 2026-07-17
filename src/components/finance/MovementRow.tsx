'use client';

import { Trash2, Edit2, ChevronRight } from 'lucide-react';
import { Movement } from '@/types/finance';
import { motion } from 'framer-motion';
import { useState } from 'react';

interface MovementRowProps {
  movement: Movement;
  onDelete: (id: string) => Promise<void>;
  onEdit?: (movement: Movement) => void;
  showActions?: boolean;
}

export function MovementRow({
  movement,
  onDelete,
  onEdit,
  showActions = true,
}: MovementRowProps) {
  const [isDeleting, setIsDeleting] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      await onDelete(movement.id);
      setShowConfirm(false);
    } catch (error) {
      console.error('Error deleting movement:', error);
      alert('Error al eliminar movimiento');
    } finally {
      setIsDeleting(false);
    }
  };

  const isIncome = movement.amount > 0;
  const categoryEmoji = getCategoryEmoji(movement.category);
  const typeEmoji = getTypeEmoji(movement.type);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="flex items-center justify-between p-4 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg hover:shadow-md transition-shadow"
    >
      {/* Left: Icon + Info */}
      <div className="flex items-center gap-4 flex-1">
        <div className="text-2xl">
          {typeEmoji} {categoryEmoji}
        </div>
        <div className="flex-1">
          <p className="font-semibold text-gray-900 dark:text-white">
            {movement.description || 'Sin descripción'}
          </p>
          <div className="flex gap-3 text-sm text-gray-500 dark:text-gray-400">
            <span>{getTypeLabel(movement.type)}</span>
            <span>•</span>
            <span>{formatDate(movement.date)}</span>
          </div>
        </div>
      </div>

      {/* Middle: Amount */}
      <div className={`text-right font-bold text-lg mr-4 min-w-[100px] ${
        isIncome ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
      }`}>
        {isIncome ? '+' : '-'} ${Math.abs(movement.amount).toFixed(2)}
      </div>

      {/* Right: Actions */}
      {showActions && (
        <div className="flex items-center gap-2">
          {showConfirm ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex gap-2"
            >
              <button
                onClick={handleDelete}
                disabled={isDeleting}
                className="px-3 py-1 bg-red-600 text-white text-sm rounded hover:bg-red-700 disabled:opacity-50"
              >
                {isDeleting ? 'Eliminando...' : 'Confirmar'}
              </button>
              <button
                onClick={() => setShowConfirm(false)}
                disabled={isDeleting}
                className="px-3 py-1 bg-gray-300 dark:bg-gray-600 text-gray-900 dark:text-white text-sm rounded hover:bg-gray-400 disabled:opacity-50"
              >
                Cancelar
              </button>
            </motion.div>
          ) : (
            <>
              {onEdit && (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => onEdit(movement)}
                  className="p-2 hover:bg-blue-100 dark:hover:bg-blue-900 rounded-lg text-blue-600 dark:text-blue-400 transition-colors"
                  title="Editar movimiento"
                >
                  <Edit2 size={18} />
                </motion.button>
              )}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowConfirm(true)}
                className="p-2 hover:bg-red-100 dark:hover:bg-red-900 rounded-lg text-red-600 dark:text-red-400 transition-colors"
                title="Eliminar movimiento (irreversible)"
              >
                <Trash2 size={18} />
              </motion.button>
            </>
          )}
        </div>
      )}
    </motion.div>
  );
}

// Utility Functions
function getTypeLabel(type: string): string {
  const labels: Record<string, string> = {
    income: 'Ingreso',
    expense: 'Gasto',
    transfer: 'Transferencia',
    savings: 'Ahorro',
    investment: 'Inversión',
    debt: 'Pago de Deuda',
    refund: 'Reembolso',
    other: 'Otro',
  };
  return labels[type] || type;
}

function getTypeEmoji(type: string): string {
  const emojis: Record<string, string> = {
    income: '📈',
    expense: '📉',
    transfer: '↔️',
    savings: '🏦',
    investment: '📊',
    debt: '💳',
    refund: '↩️',
    other: '📝',
  };
  return emojis[type] || '💰';
}

function getCategoryEmoji(category: string): string {
  const emojis: Record<string, string> = {
    salary: '💼',
    bonus: '🎁',
    freelance: '💻',
    investment: '📈',
    food: '🍔',
    transport: '🚗',
    utilities: '💡',
    rent: '🏠',
    entertainment: '🎬',
    shopping: '🛍️',
    health: '🏥',
    education: '📚',
  };
  return emojis[category] || '📌';
}

function formatDate(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleDateString('es-ES', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}
