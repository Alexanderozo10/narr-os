'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { Movement } from '@/types/finance';
import { PAYMENT_METHOD_CONFIG } from '@/constants/finance';

interface DebtPaymentFormProps {
  onSubmit: (movement: Movement) => void;
  onCancel: () => void;
  accounts: any[];
}

export function DebtPaymentForm({ onSubmit, onCancel, accounts }: DebtPaymentFormProps) {
  const [formData, setFormData] = useState({
    accountId: '',
    creditor: '',
    amount: '',
    paymentMethod: 'transfer',
    date: new Date().toISOString().split('T')[0],
    time: new Date().toTimeString().slice(0, 5),
    description: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const movement: Movement = {
      id: `mov_${Date.now()}`,
      userId: 'user-1',
      type: 'transfer',
      amount: -parseFloat(formData.amount),
      accountId: formData.accountId,
      category: 'debt_payment',
      paymentMethod: formData.paymentMethod,
      date: new Date(`${formData.date}T${formData.time}`),
      description: `Pago a ${formData.creditor}: ${formData.description || 'Pago de deuda'}`,
      tags: ['deuda', 'pago', formData.creditor],
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    onSubmit(movement);
  };

  return (
    <motion.form
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      onSubmit={handleSubmit}
      className="space-y-6"
    >
      {/* Cuenta de pago */}
      <div>
        <label className="block text-sm font-semibold mb-2 text-gray-900 dark:text-white">
          Cuenta de Pago *
        </label>
        <select
          required
          value={formData.accountId}
          onChange={(e) => setFormData({ ...formData, accountId: e.target.value })}
          className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-rose-500"
        >
          <option value="">Selecciona una cuenta</option>
          {accounts.map((account) => (
            <option key={account.id} value={account.id}>
              {account.name} - ${account.balance}
            </option>
          ))}
        </select>
      </div>

      {/* Acreedor */}
      <div>
        <label className="block text-sm font-semibold mb-2 text-gray-900 dark:text-white">
          Acreedor / Prestamista *
        </label>
        <input
          type="text"
          required
          value={formData.creditor}
          onChange={(e) => setFormData({ ...formData, creditor: e.target.value })}
          className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-rose-500"
          placeholder="Ej: Banco ABC, Tarjeta Crédito, Prestamista"
        />
      </div>

      {/* Monto */}
      <div>
        <label className="block text-sm font-semibold mb-2 text-gray-900 dark:text-white">
          Monto *
        </label>
        <div className="relative">
          <span className="absolute left-4 top-3 text-rose-600 text-xl">$</span>
          <input
            type="number"
            step="0.01"
            min="0"
            required
            value={formData.amount}
            onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
            className="w-full pl-8 pr-4 py-3 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-rose-500"
            placeholder="0.00"
          />
        </div>
      </div>

      {/* Método de pago */}
      <div>
        <label className="block text-sm font-semibold mb-2 text-gray-900 dark:text-white">
          Método de Pago
        </label>
        <select
          value={formData.paymentMethod}
          onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value })}
          className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-rose-500"
        >
          {Object.entries(PAYMENT_METHOD_CONFIG).map(([key, config]) => (
            <option key={key} value={key}>
              {config.icon} {config.label}
            </option>
          ))}
        </select>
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
            className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-rose-500"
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
            className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-rose-500"
          />
        </div>
      </div>

      {/* Descripción */}
      <div>
        <label className="block text-sm font-semibold mb-2 text-gray-900 dark:text-white">
          Referencia/Nota
        </label>
        <input
          type="text"
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-rose-500"
          placeholder="Ej: Pago mensual, Cuota 5 de 12"
        />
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
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          type="submit"
          className="flex-1 px-6 py-3 rounded-lg bg-gradient-to-r from-rose-600 to-orange-600 text-white font-semibold hover:from-rose-700 hover:to-orange-700 shadow-lg"
        >
          💳 Registrar Pago
        </motion.button>
      </div>
    </motion.form>
  );
}
