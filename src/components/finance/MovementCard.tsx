'use client';

import { motion } from 'framer-motion';
import { Movement, MovementType, IncomeCategory, ExpenseCategory } from '@/types/finance';
import { INCOME_CATEGORY_CONFIG, EXPENSE_CATEGORY_CONFIG } from '@/constants/finance';
import { Edit2, Trash2, MoreVertical } from 'lucide-react';
import { cn } from '@/lib/cn';

interface MovementCardProps {
  movement: Movement;
  onEdit?: (movementId: string) => void;
  onDelete?: (movementId: string) => void;
  onMenu?: (movementId: string) => void;
  currencySymbol?: string;
}

/**
 * MovementCard Component
 * Tarjeta para mostrar un movimiento financiero
 * Incluye: categoría, monto, fecha, descripción, acciones
 */
export const MovementCard = ({
  movement,
  onEdit,
  onDelete,
  onMenu,
  currencySymbol = '$',
}: MovementCardProps) => {
  const getCategoryConfig = () => {
    if (
      movement.category === 'salary' ||
      movement.category === 'freelance' ||
      movement.category === 'investment_returns' ||
      movement.category === 'bonus' ||
      movement.category === 'gift' ||
      movement.category === 'other_income'
    ) {
      return INCOME_CATEGORY_CONFIG[movement.category as IncomeCategory];
    }
    return EXPENSE_CATEGORY_CONFIG[movement.category as ExpenseCategory];
  };

  const config = getCategoryConfig();
  const isIncome = movement.type === MovementType.INCOME || movement.type === MovementType.RETURN;
  const isExpense = movement.type === MovementType.EXPENSE;

  const amountColor = isIncome
    ? 'text-green-600 dark:text-green-400'
    : isExpense
      ? 'text-red-600 dark:text-red-400'
      : 'text-gray-600 dark:text-gray-400';

  const amountSign = isIncome ? '+' : isExpense ? '-' : '';

  // Convertir a Date si es string (viene de Supabase como ISO string)
  const dateObj = movement.date instanceof Date ? movement.date : new Date(movement.date);

  const formattedDate = new Intl.DateTimeFormat('es-ES', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(dateObj);

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      transition={{ duration: 0.2 }}
      className="group rounded-lg border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-4 transition-all duration-200 hover:shadow-md hover:border-gray-300 dark:hover:border-slate-600"
    >
      {/* Content */}
      <div className="flex items-center justify-between gap-4">
        {/* Icon + Info */}
        <div className="flex items-start gap-3 flex-1 min-w-0">
          <div
            className="flex-shrink-0 h-12 w-12 rounded-lg flex items-center justify-center text-xl"
            style={{
              backgroundColor: `${config?.color}20`,
            }}
          >
            {config?.emoji}
          </div>

          <div className="flex-1 min-w-0">
            {/* Category + Date */}
            <p className="font-semibold text-gray-900 dark:text-white truncate">
              {config?.label}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400" suppressHydrationWarning>
              {formattedDate}
            </p>

            {/* Description */}
            {movement.description && (
              <p className="text-sm text-gray-600 dark:text-gray-300 truncate mt-1">
                {movement.description}
              </p>
            )}

            {/* Tags */}
            {movement.tags && movement.tags.length > 0 && (
              <div className="flex gap-1 mt-2 flex-wrap">
                {movement.tags.slice(0, 2).map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center rounded-full bg-gray-100 dark:bg-slate-700 px-2 py-0.5 text-xs font-medium text-gray-600 dark:text-gray-300"
                  >
                    #{tag}
                  </span>
                ))}
                {movement.tags.length > 2 && (
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    +{movement.tags.length - 2}
                  </span>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Amount + Actions */}
        <div className="flex items-center gap-2">
          {/* Amount */}
          <div className="text-right">
            <p className={cn('text-lg font-bold', amountColor)} suppressHydrationWarning>
              {amountSign}{currencySymbol}{Math.abs(movement.amount).toLocaleString('es-ES', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </p>
          </div>

          {/* Actions - Visible on hover */}
          <div className="flex items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100">
            {onEdit && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onEdit(movement.id);
                }}
                className="rounded p-1.5 hover:bg-blue-50 dark:hover:bg-blue-950"
                title="Editar"
              >
                <Edit2 size={16} className="text-blue-600 dark:text-blue-400" />
              </button>
            )}

            {onDelete && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  if (window.confirm('¿Eliminar este movimiento?')) {
                    onDelete(movement.id);
                  }
                }}
                className="rounded p-1.5 hover:bg-red-50 dark:hover:bg-red-950"
                title="Eliminar"
              >
                <Trash2 size={16} className="text-red-600 dark:text-red-400" />
              </button>
            )}

            {onMenu && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onMenu(movement.id);
                }}
                className="rounded p-1.5 hover:bg-gray-100 dark:hover:bg-slate-700"
                title="Más opciones"
              >
                <MoreVertical size={16} className="text-gray-400" />
              </button>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default MovementCard;
