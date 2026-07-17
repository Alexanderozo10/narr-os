/**
 * @file SavingsConfigModal.tsx
 * @description Modal para configurar integración de ahorro con hábitos
 *
 * Permite:
 * - Seleccionar cuenta de ahorro
 * - Establecer monto por completitud
 * - Establecer meta de ahorro
 * - Ver estado actual del ahorro
 */

import React, { useState, useEffect } from 'react';
import { X, DollarSign } from 'lucide-react';
import { supabase } from '@/lib/supabase-client';
import * as habitIntegration from '@/services/habits/habitIntegrationService';

interface SavingsConfigModalProps {
  isOpen: boolean;
  onClose: () => void;
  habitId: string;
  habitTitle: string;
  savingsAccountId?: string;
  savingsAmountPerDay?: number;
  savingsGoal?: number;
  onSave?: (data: any) => void;
}

interface SavingsAccount {
  id: string;
  name: string;
  currency: string;
  balance: number;
  type: string;
}

export const SavingsConfigModal: React.FC<SavingsConfigModalProps> = ({
  isOpen,
  onClose,
  habitId,
  habitTitle,
  savingsAccountId,
  savingsAmountPerDay = 0,
  savingsGoal,
  onSave,
}) => {
  const [selectedAccountId, setSelectedAccountId] = useState<string>(
    savingsAccountId || ''
  );
  const [amountPerCompletion, setAmountPerCompletion] = useState<number>(
    savingsAmountPerDay || 0
  );
  const [goal, setGoal] = useState<number>(savingsGoal || 0);
  const [accounts, setAccounts] = useState<SavingsAccount[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Cargar cuentas disponibles
  useEffect(() => {
    if (!isOpen) return;

    const loadAccounts = async () => {
      try {
        setIsLoading(true);
        const { data, error: err } = await supabase
          .from('accounts')
          .select('id, name, currency, balance, type')
          .eq('type', 'savings')
          .order('created_at', { ascending: false });

        if (err) throw err;

        setAccounts(data || []);
        setError(null);
      } catch (err: any) {
        console.error('Error loading accounts:', err);
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    loadAccounts();
  }, [isOpen]);

  const handleSave = async () => {
    if (!selectedAccountId || amountPerCompletion <= 0) {
      setError('Selecciona una cuenta y un monto válido');
      return;
    }

    try {
      setIsLoading(true);
      await habitIntegration.linkHabitToSavingsAccount(
        habitId,
        selectedAccountId,
        amountPerCompletion,
        goal > 0 ? goal : undefined
      );

      onSave?.({
        savingsAccountId: selectedAccountId,
        savingsAmountPerDay: amountPerCompletion,
        savingsGoal: goal > 0 ? goal : undefined,
      });

      onClose();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const selectedAccount = accounts.find((a) => a.id === selectedAccountId);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center">
      <div className="bg-card rounded-lg shadow-lg max-w-md w-full mx-4 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border sticky top-0 bg-card">
          <h2 className="text-lg font-semibold">Configurar Ahorro</h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-muted rounded-md transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 space-y-4">
          {/* Habit info */}
          <div className="p-3 rounded-lg bg-muted/50">
            <p className="text-xs text-muted-foreground mb-1">Hábito</p>
            <p className="font-semibold">{habitTitle}</p>
          </div>

          {/* Account selection */}
          <div className="space-y-2">
            <label className="text-sm font-semibold">
              Cuenta de Ahorro
            </label>
            <select
              value={selectedAccountId}
              onChange={(e) => setSelectedAccountId(e.target.value)}
              disabled={isLoading}
              className="w-full px-3 py-2 rounded-md border border-border bg-background text-foreground text-sm"
            >
              <option value="">Seleccionar cuenta...</option>
              {accounts.map((account) => (
                <option key={account.id} value={account.id}>
                  {account.name} ({account.currency}) - Saldo: {account.balance.toFixed(2)}
                </option>
              ))}
            </select>
            {accounts.length === 0 && (
              <p className="text-xs text-muted-foreground">
                No hay cuentas de ahorro disponibles. Crea una en el módulo de finanzas.
              </p>
            )}
          </div>

          {/* Amount per completion */}
          <div className="space-y-2">
            <label className="text-sm font-semibold">
              Monto por Completitud
            </label>
            <div className="flex items-center gap-2">
              <DollarSign className="h-4 w-4 text-muted-foreground flex-shrink-0" />
              <input
                type="number"
                min="0"
                step="0.01"
                value={amountPerCompletion}
                onChange={(e) => setAmountPerCompletion(parseFloat(e.target.value) || 0)}
                disabled={isLoading}
                placeholder="0.00"
                className="flex-1 px-3 py-2 rounded-md border border-border bg-background text-foreground text-sm"
              />
            </div>
            <p className="text-xs text-muted-foreground">
              Se transferirá este monto cada vez que completes el hábito
            </p>
          </div>

          {/* Savings goal */}
          <div className="space-y-2">
            <label className="text-sm font-semibold">
              Meta de Ahorro (Opcional)
            </label>
            <div className="flex items-center gap-2">
              <DollarSign className="h-4 w-4 text-muted-foreground flex-shrink-0" />
              <input
                type="number"
                min="0"
                step="0.01"
                value={goal}
                onChange={(e) => setGoal(parseFloat(e.target.value) || 0)}
                disabled={isLoading}
                placeholder="0.00"
                className="flex-1 px-3 py-2 rounded-md border border-border bg-background text-foreground text-sm"
              />
            </div>
            <p className="text-xs text-muted-foreground">
              Puedes establecer una meta de ahorro (dejar en 0 para sin meta)
            </p>
          </div>

          {/* Preview */}
          {selectedAccount && amountPerCompletion > 0 && (
            <div className="p-3 rounded-lg bg-emerald-50 dark:bg-emerald-900/20 space-y-2">
              <p className="text-sm font-semibold text-emerald-900 dark:text-emerald-400">
                Resumen
              </p>
              <div className="text-xs space-y-1 text-emerald-900 dark:text-emerald-400">
                <div className="flex justify-between">
                  <span>Cuenta:</span>
                  <span className="font-semibold">{selectedAccount.name}</span>
                </div>
                <div className="flex justify-between">
                  <span>Por completitud:</span>
                  <span className="font-semibold">
                    {selectedAccount.currency} {amountPerCompletion.toFixed(2)}
                  </span>
                </div>
                {goal > 0 && (
                  <div className="flex justify-between">
                    <span>Meta:</span>
                    <span className="font-semibold">
                      {selectedAccount.currency} {goal.toFixed(2)}
                    </span>
                  </div>
                )}
                {goal > 0 && amountPerCompletion > 0 && (
                  <div className="flex justify-between text-green-700 dark:text-green-400 pt-1 border-t border-green-200 dark:border-green-800">
                    <span>Días para meta:</span>
                    <span className="font-semibold">
                      ~{Math.ceil(goal / amountPerCompletion)} días
                    </span>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Error */}
          {error && (
            <div className="p-3 rounded-md bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 text-sm">
              {error}
            </div>
          )}

          {/* Info */}
          <div className="p-3 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-blue-900 dark:text-blue-400 text-xs space-y-1">
            <p className="font-semibold">Cómo funciona:</p>
            <ul className="list-disc list-inside space-y-1">
              <li>El dinero se transfiere automáticamente cuando completas el hábito</li>
              <li>Se crea un registro de movimiento para cada transferencia</li>
              <li>Puedes ver tu progreso en la tarjeta del hábito</li>
            </ul>
          </div>
        </div>

        {/* Footer */}
        <div className="flex gap-2 p-4 border-t border-border sticky bottom-0 bg-card">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2 rounded-md border border-border hover:bg-muted transition-colors text-sm font-medium"
          >
            Cancelar
          </button>
          <button
            onClick={handleSave}
            disabled={!selectedAccountId || amountPerCompletion <= 0 || isLoading}
            className="flex-1 px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors disabled:opacity-50 text-sm font-medium"
          >
            Guardar
          </button>
        </div>
      </div>
    </div>
  );
};

export default SavingsConfigModal;
