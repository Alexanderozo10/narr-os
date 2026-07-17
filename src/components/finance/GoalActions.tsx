'use client';

import { Trash2, Edit2, Plus } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState } from 'react';

interface GoalActionsProps {
  goalId: string;
  onAddFunds?: (amount: number) => Promise<void>;
  onEdit?: () => void;
  onDelete?: (id: string) => Promise<void>;
  disabled?: boolean;
}

export function GoalActions({
  goalId,
  onAddFunds,
  onEdit,
  onDelete,
  disabled = false,
}: GoalActionsProps) {
  const [isDeleting, setIsDeleting] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleAddFunds = async (amount: number) => {
    if (!onAddFunds || isLoading) return;
    setIsLoading(true);
    try {
      await onAddFunds(amount);
    } catch (error) {
      console.error('Error adding funds:', error);
      alert('Error al agregar dinero');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!onDelete || isDeleting) return;
    setIsDeleting(true);
    try {
      console.log('🗑️ [GoalActions] Iniciando eliminación de meta:', goalId);
      await onDelete(goalId);
      console.log('✅ [GoalActions] Meta eliminada exitosamente');
      setShowConfirm(false);
    } catch (error: any) {
      console.error('❌ [GoalActions] Error deleting goal:', error?.message || error);
      console.error('Error details:', error);
      alert(`Error al eliminar meta: ${error?.message || 'Intenta de nuevo'}`);
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="space-y-3">
      {/* Quick Add Buttons */}
      {onAddFunds && !showConfirm && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex flex-wrap gap-2"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleAddFunds(100)}
            disabled={isLoading || disabled}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-medium rounded-lg hover:from-emerald-600 hover:to-teal-600 disabled:opacity-50 transition-all"
          >
            <Plus size={18} />
            +$100
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleAddFunds(500)}
            disabled={isLoading || disabled}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-medium rounded-lg hover:from-cyan-600 hover:to-blue-600 disabled:opacity-50 transition-all"
          >
            <Plus size={18} />
            +$500
          </motion.button>

          {/* Edit Button */}
          {onEdit && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onEdit}
              disabled={disabled}
              className="flex items-center gap-2 px-4 py-2 bg-yellow-100 dark:bg-yellow-900 text-yellow-700 dark:text-yellow-300 font-medium rounded-lg hover:bg-yellow-200 dark:hover:bg-yellow-800 disabled:opacity-50 transition-all"
              title="Editar meta"
            >
              <Edit2 size={18} />
              Editar
            </motion.button>
          )}

          {/* Delete Button */}
          {onDelete && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowConfirm(true)}
              disabled={disabled}
              className="flex items-center gap-2 px-4 py-2 bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-300 font-medium rounded-lg hover:bg-red-200 dark:hover:bg-red-800 disabled:opacity-50 transition-all"
              title="Eliminar meta (irreversible)"
            >
              <Trash2 size={18} />
              Eliminar
            </motion.button>
          )}
        </motion.div>
      )}

      {/* Confirmation Dialog */}
      {showConfirm && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg space-y-3"
        >
          <p className="font-semibold text-red-900 dark:text-red-200">
            ⚠️ ¿Eliminar esta meta?
          </p>
          <p className="text-sm text-red-800 dark:text-red-300">
            Esta acción no se puede deshacer. Se eliminarán todos los datos de esta meta de forma permanente.
          </p>
          <div className="flex gap-2">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleDelete}
              disabled={isDeleting}
              className="flex-1 px-4 py-2 bg-red-600 text-white font-medium rounded-lg hover:bg-red-700 disabled:opacity-50 transition-all"
            >
              {isDeleting ? 'Eliminando...' : 'Sí, Eliminar'}
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowConfirm(false)}
              disabled={isDeleting}
              className="flex-1 px-4 py-2 bg-gray-300 dark:bg-gray-600 text-gray-900 dark:text-white font-medium rounded-lg hover:bg-gray-400 disabled:opacity-50 transition-all"
            >
              Cancelar
            </motion.button>
          </div>
        </motion.div>
      )}

      {/* Loading State */}
      {isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center text-sm text-gray-600 dark:text-gray-400"
        >
          Procesando...
        </motion.div>
      )}
    </div>
  );
}
