'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { useState } from 'react';
import { Movement } from '@/types/finance';
import { IncomeForm } from './forms/IncomeForm';
import { ExpenseForm } from './forms/ExpenseForm';
import { TransferForm } from './forms/TransferForm';
import { SavingsForm } from './forms/SavingsForm';
import { InvestmentForm } from './forms/InvestmentForm';
import { DebtPaymentForm } from './forms/DebtPaymentForm';

type MovementType = 'income' | 'expense' | 'transfer' | 'savings' | 'investment' | 'debt' | 'refund' | 'other';

interface NewMovementModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (movement: Movement) => void | Promise<void>;
  accounts: any[];
  savingGoals?: any[];
}

const movementTypes = [
  { id: 'income', label: 'Ingreso', emoji: '📈', description: 'Dinero que entra' },
  { id: 'expense', label: 'Gasto', emoji: '📉', description: 'Dinero que sale' },
  { id: 'transfer', label: 'Transferencia', emoji: '↔️', description: 'Entre cuentas' },
  { id: 'savings', label: 'Ahorro', emoji: '🏦', description: 'Hacia una meta' },
  { id: 'investment', label: 'Inversión', emoji: '📊', description: 'Compra de activo' },
  { id: 'debt', label: 'Pago de Deuda', emoji: '💳', description: 'Pagar prestamista' },
  { id: 'refund', label: 'Reembolso', emoji: '↩️', description: 'Devolver dinero' },
  { id: 'other', label: 'Otro Movimiento', emoji: '📝', description: 'Otro tipo' },
];

export function NewMovementModal({
  isOpen,
  onClose,
  onSubmit,
  accounts,
  savingGoals,
}: NewMovementModalProps) {
  const [step, setStep] = useState<'select' | 'form'>('select');
  const [selectedType, setSelectedType] = useState<MovementType | null>(null);

  const handleTypeSelect = (type: MovementType) => {
    setSelectedType(type);
    setStep('form');
  };

  const handleFormSubmit = async (movement: Movement) => {
    try {
      await Promise.resolve(onSubmit(movement));
      handleClose();
    } catch (err) {
      console.error('❌ Error en handleFormSubmit:', err);
      // El error ya está siendo mostrado por el hook
    }
  };

  const handleClose = () => {
    setStep('select');
    setSelectedType(null);
    onClose();
  };

  const renderForm = () => {
    switch (selectedType) {
      case 'income':
        return (
          <IncomeForm
            onSubmit={handleFormSubmit}
            onCancel={() => setStep('select')}
            accounts={accounts}
          />
        );
      case 'expense':
        return (
          <ExpenseForm
            onSubmit={handleFormSubmit}
            onCancel={() => setStep('select')}
            accounts={accounts}
          />
        );
      case 'transfer':
        return (
          <TransferForm
            onSubmit={handleFormSubmit}
            onCancel={() => setStep('select')}
            accounts={accounts}
          />
        );
      case 'savings':
        return (
          <SavingsForm
            onSubmit={handleFormSubmit}
            onCancel={() => setStep('select')}
            accounts={accounts}
            goals={savingGoals || []}
          />
        );
      case 'investment':
        return (
          <InvestmentForm
            onSubmit={handleFormSubmit}
            onCancel={() => setStep('select')}
            accounts={accounts}
          />
        );
      case 'debt':
        return (
          <DebtPaymentForm
            onSubmit={handleFormSubmit}
            onCancel={() => setStep('select')}
            accounts={accounts}
          />
        );
      default:
        return null;
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white dark:bg-slate-800 rounded-2xl max-w-2xl w-full max-h-[90vh] shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-cyan-600 p-6 flex items-center justify-between rounded-t-2xl">
              <h2 className="text-2xl font-bold text-white">
                ➕ {step === 'select' ? 'Nuevo Movimiento' : 'Registrar ' + (selectedType || '')}
              </h2>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleClose}
                className="text-white hover:bg-white/20 p-2 rounded-lg transition-colors"
              >
                <X size={24} />
              </motion.button>
            </div>

            {/* Content */}
            <div className="p-6 overflow-y-auto flex-1">
              {step === 'select' ? (
                // Selector de tipo
                <motion.div
                  key="select"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-4"
                >
                  <p className="text-gray-600 dark:text-gray-400 text-center mb-6">
                    ¿Qué deseas registrar?
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {movementTypes.map((type) => (
                      <motion.button
                        key={type.id}
                        whileHover={{ scale: 1.05, y: -5 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleTypeSelect(type.id as MovementType)}
                        className="p-6 rounded-xl border-2 border-gray-200 dark:border-slate-700 hover:border-blue-600 dark:hover:border-blue-400 transition-all text-left group hover:shadow-lg hover:bg-blue-50 dark:hover:bg-blue-950"
                      >
                        <div className="text-3xl mb-3">{type.emoji}</div>
                        <h3 className="font-bold text-gray-900 dark:text-white group-hover:text-blue-600">
                          {type.label}
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                          {type.description}
                        </p>
                      </motion.button>
                    ))}
                  </div>
                </motion.div>
              ) : (
                // Formulario dinámico
                <motion.div
                  key="form"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  {renderForm()}
                </motion.div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
