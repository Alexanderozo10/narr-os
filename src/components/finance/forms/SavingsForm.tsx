'use client';

import { motion } from 'framer-motion';
import { useState, useMemo } from 'react';
import { Movement } from '@/types/finance';

interface SavingsFormProps {
  onSubmit: (movement: Movement) => void;
  onCancel: () => void;
  accounts: any[];
  goals: any[];
}

export function SavingsForm({ onSubmit, onCancel, accounts, goals }: SavingsFormProps) {
  const [formData, setFormData] = useState({
    fromAccountId: '',
    goalId: '',
    amount: '',
    date: new Date().toISOString().split('T')[0],
    time: new Date().toTimeString().slice(0, 5),
  });

  // ✅ Calcular validaciones basado en la meta seleccionada
  const validation = useMemo(() => {
    if (!formData.goalId) return { isValid: true, error: '', maxAmount: 0, remaining: 0 };

    const selectedGoal = goals.find(g => g.id === formData.goalId);
    if (!selectedGoal) return { isValid: true, error: '', maxAmount: 0, remaining: 0 };

    // Si ya está completada
    if (selectedGoal.status === 'completed') {
      return {
        isValid: false,
        error: `❌ Meta "${selectedGoal.title}" ya está completada ($${selectedGoal.currentAmount}/$${selectedGoal.targetAmount})`,
        maxAmount: 0,
        remaining: 0,
      };
    }

    // Calcular cuánto falta
    const remaining = selectedGoal.targetAmount - selectedGoal.currentAmount;
    const inputAmount = parseFloat(formData.amount) || 0;

    // Si el monto supera lo restante
    if (inputAmount > remaining) {
      return {
        isValid: false,
        error: `⚠️ El monto supera lo restante. Máximo: $${remaining.toFixed(2)}`,
        maxAmount: remaining,
        remaining,
      };
    }

    return {
      isValid: true,
      error: '',
      maxAmount: remaining,
      remaining,
    };
  }, [formData.goalId, formData.amount, goals]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // No permitir envío si hay validación fallida
    if (!validation.isValid) return;

    const selectedGoal = goals.find(g => g.id === formData.goalId);
    const emoji = selectedGoal?.emoji || '🎯';

    const movement: Movement = {
      id: `mov_${Date.now()}`,
      userId: 'user-1',
      type: 'savings',
      amount: parseFloat(formData.amount), // ✅ Positivo - será restado en el cálculo
      accountId: formData.fromAccountId,
      category: 'savings',
      date: new Date(`${formData.date}T${formData.time}`),
      description: `${emoji} Depósito a ${selectedGoal?.title || 'meta de ahorro'}`,
      tags: ['ahorro', selectedGoal?.title, `goalId:${formData.goalId}`],
      createdAt: new Date(),
      updatedAt: new Date(),
    } as any;

    onSubmit(movement);
  };

  return (
    <motion.form
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      onSubmit={handleSubmit}
      className="space-y-6"
    >
      {/* Cuenta origen */}
      <div>
        <label className="block text-sm font-semibold mb-2 text-gray-900 dark:text-white">
          Cuenta Origen *
        </label>
        <select
          required
          value={formData.fromAccountId}
          onChange={(e) => setFormData({ ...formData, fromAccountId: e.target.value })}
          className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-cyan-500"
        >
          <option value="">Selecciona una cuenta</option>
          {accounts.map((account) => (
            <option key={account.id} value={account.id}>
              {account.name} - ${account.balance}
            </option>
          ))}
        </select>
      </div>

      {/* Meta de ahorro */}
      <div>
        <label className="block text-sm font-semibold mb-2 text-gray-900 dark:text-white">
          Meta de Ahorro *
        </label>
        {goals && goals.length > 0 ? (
          <select
            required
            value={formData.goalId}
            onChange={(e) => setFormData({ ...formData, goalId: e.target.value })}
            className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-cyan-500"
          >
            <option value="">Selecciona una meta</option>
            {goals.map((goal) => (
              <option key={goal.id} value={goal.id}>
                {goal.emoji} {goal.title} - ${goal.targetAmount}
              </option>
            ))}
          </select>
        ) : (
          <div className="w-full px-4 py-3 rounded-lg border border-red-300 dark:border-red-700 bg-red-50 dark:bg-red-950 text-red-800 dark:text-red-200">
            <p className="font-semibold mb-2">⚠️ No hay metas disponibles</p>
            <p className="text-sm">Crea una meta primero en la sección Metas de Ahorro</p>
          </div>
        )}
      </div>

      {/* Monto */}
      <div>
        <label className="block text-sm font-semibold mb-2 text-gray-900 dark:text-white">
          Monto a Ahorrar *
        </label>

        {/* Info de la meta */}
        {formData.goalId && goals.find(g => g.id === formData.goalId) && (
          <div className="mb-3 p-3 rounded-lg bg-cyan-50 dark:bg-cyan-950 border border-cyan-300 dark:border-cyan-700">
            <p className="text-sm text-cyan-900 dark:text-cyan-200">
              <span className="font-semibold">Falta por ahorrar:</span> ${validation.remaining.toFixed(2)}
            </p>
          </div>
        )}

        <div className="relative">
          <span className="absolute left-4 top-3 text-cyan-600 text-xl">$</span>
          <input
            type="number"
            step="0.01"
            min="0"
            max={validation.maxAmount || undefined}
            required
            value={formData.amount}
            onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
            className={`w-full pl-8 pr-4 py-3 rounded-lg border bg-white dark:bg-slate-700 text-gray-900 dark:text-white focus:ring-2 ${
              validation.isValid
                ? 'border-gray-300 dark:border-slate-600 focus:ring-cyan-500'
                : 'border-red-400 dark:border-red-600 focus:ring-red-500'
            }`}
            placeholder="0.00"
          />
        </div>

        {/* Error message */}
        {validation.error && (
          <p className="mt-2 text-sm text-red-600 dark:text-red-400 font-semibold">
            {validation.error}
          </p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold mb-2 text-gray-900 dark:text-white">
            Fecha *
          </label>
          <input
            type="date"
            required
            value={formData.date}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
            className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-cyan-500"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2 text-gray-900 dark:text-white">
            Hora
          </label>
          <input
            type="time"
            value={formData.time}
            onChange={(e) => setFormData({ ...formData, time: e.target.value })}
            className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-cyan-500"
          />
        </div>
      </div>

      {/* Buttons */}
      <div className="flex gap-4 pt-6 border-t border-gray-200 dark:border-slate-700">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          type="button"
          onClick={onCancel}
          className="flex-1 px-6 py-3 rounded-lg border border-gray-300 dark:border-slate-600 text-gray-900 dark:text-white font-semibold hover:bg-gray-100 dark:hover:bg-slate-700"
        >
          Cancelar
        </motion.button>
        <motion.button
          whileHover={validation.isValid ? { scale: 1.05 } : {}}
          whileTap={validation.isValid ? { scale: 0.95 } : {}}
          type="submit"
          disabled={!validation.isValid || !formData.amount}
          className={`flex-1 px-6 py-3 rounded-lg font-semibold text-white ${
            validation.isValid && formData.amount
              ? 'bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 shadow-lg cursor-pointer'
              : 'bg-gray-400 dark:bg-gray-600 cursor-not-allowed opacity-50'
          }`}
        >
          🏦 Guardar para Meta
        </motion.button>
      </div>
    </motion.form>
  );
}
