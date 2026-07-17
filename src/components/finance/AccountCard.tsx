'use client';

import { motion } from 'framer-motion';
import { Account } from '@/types/finance';
import { Edit2, Trash2, MoreVertical } from 'lucide-react';
import { cn } from '@/lib/cn';

interface AccountCardProps {
  account: Account;
  onEdit?: (accountId: string) => void;
  onDelete?: (accountId: string) => void;
  onMenu?: (accountId: string) => void;
  onClick?: (accountId: string) => void;
  currencySymbol?: string;
  showPercentage?: number; // Porcentaje del total
}

/**
 * AccountCard Component
 * Tarjeta para mostrar una cuenta financiera
 * Incluye: tipo, saldo, porcentaje, acciones
 */
export const AccountCard = ({
  account,
  onEdit,
  onDelete,
  onMenu,
  onClick,
  currencySymbol = '$',
  showPercentage,
}: AccountCardProps) => {
  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm('¿Eliminar esta cuenta?')) {
      onDelete?.(account.id);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      onClick={() => onClick?.(account.id)}
      className={cn(
        'group rounded-xl border-2 p-6 transition-all duration-200',
        onClick && 'cursor-pointer',
        account.isActive
          ? 'border-gray-200 bg-white hover:shadow-lg hover:border-gray-300 dark:border-slate-700 dark:bg-slate-800 dark:hover:border-slate-600'
          : 'border-gray-200 bg-gray-50 dark:border-slate-700 dark:bg-slate-900 opacity-60'
      )}
      style={{
        borderTopColor: account.color,
        borderTopWidth: '4px',
      }}
    >
      {/* Header: Icon + Name */}
      <div className="mb-4 flex items-start justify-between">
        <div>
          <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-1">
            {account.name}
          </p>
          {account.bank && (
            <p className="text-xs text-gray-500 dark:text-gray-500">{account.bank}</p>
          )}
        </div>
        <span className="text-2xl">{account.icon}</span>
      </div>

      {/* Balance */}
      <div className="mb-4">
        <p className="text-3xl font-bold" style={{ color: account.color }}>
          {currencySymbol}{Math.abs(account.balance).toLocaleString('es-ES', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })}
        </p>
        {account.balance < 0 && (
          <p className="text-xs text-red-600 dark:text-red-400 mt-1">
            Saldo negativo
          </p>
        )}
      </div>

      {/* Percentage Bar */}
      {showPercentage !== undefined && (
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs font-medium text-gray-600 dark:text-gray-400">
              {showPercentage.toFixed(1)}% del total
            </p>
          </div>
          <div className="h-2 w-full rounded-full bg-gray-200 dark:bg-slate-700 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${showPercentage}%` }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="h-full rounded-full"
              style={{ backgroundColor: account.color }}
            />
          </div>
        </div>
      )}

      {/* Status Badge */}
      <div className="mb-4">
        <span
          className={cn(
            'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium',
            account.isActive
              ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300'
              : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
          )}
        >
          {account.isActive ? '✓ Activa' : 'Inactiva'}
        </span>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100 border-t border-gray-200 dark:border-slate-700 pt-4">
        {onEdit && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onEdit(account.id);
            }}
            className="flex items-center gap-1.5 rounded px-2 py-1 text-xs font-medium text-blue-600 hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-blue-950"
            title="Editar"
          >
            <Edit2 size={14} />
            <span className="hidden sm:inline">Editar</span>
          </button>
        )}

        {onDelete && (
          <button
            onClick={handleDelete}
            className="flex items-center gap-1.5 rounded px-2 py-1 text-xs font-medium text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950"
            title="Eliminar"
          >
            <Trash2 size={14} />
            <span className="hidden sm:inline">Eliminar</span>
          </button>
        )}

        {onMenu && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onMenu(account.id);
            }}
            className="ml-auto rounded p-1.5 hover:bg-gray-100 dark:hover:bg-slate-700"
            title="Más opciones"
          >
            <MoreVertical size={14} className="text-gray-400" />
          </button>
        )}
      </div>
    </motion.div>
  );
};

export default AccountCard;
