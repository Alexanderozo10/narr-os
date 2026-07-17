'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { Movement } from '@/types/finance';
import { INVESTMENT_TYPE_CONFIG } from '@/constants/finance';

interface InvestmentFormProps {
  onSubmit: (movement: Movement) => void;
  onCancel: () => void;
  accounts: any[];
}

export function InvestmentForm({ onSubmit, onCancel, accounts }: InvestmentFormProps) {
  const [formData, setFormData] = useState({
    investmentType: 'stocks',
    assetName: '',
    quantity: '',
    purchasePrice: '',
    commission: '',
    accountId: '',
    date: new Date().toISOString().split('T')[0],
    time: new Date().toTimeString().slice(0, 5),
    observations: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const totalAmount = (parseFloat(formData.quantity) * parseFloat(formData.purchasePrice)) + parseFloat(formData.commission || '0');

    const movement: Movement = {
      id: `mov_${Date.now()}`,
      userId: 'user-1',
      type: 'investment',
      amount: totalAmount,
      accountId: formData.accountId,
      category: 'investment',
      subcategory: formData.investmentType,
      date: new Date(`${formData.date}T${formData.time}`),
      description: `Compra: ${formData.assetName}`,
      tags: ['inversión', formData.investmentType, formData.assetName],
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
      {/* Tipo de inversión */}
      <div>
        <label className="block text-sm font-semibold mb-2 text-gray-900 dark:text-white">
          Tipo de Inversión *
        </label>
        <select
          required
          value={formData.investmentType}
          onChange={(e) => setFormData({ ...formData, investmentType: e.target.value })}
          className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-emerald-500"
        >
          {Object.entries(INVESTMENT_TYPE_CONFIG).map(([key, config]) => (
            <option key={key} value={key}>
              {config.emoji} {config.label}
            </option>
          ))}
        </select>
      </div>

      {/* Nombre del activo */}
      <div>
        <label className="block text-sm font-semibold mb-2 text-gray-900 dark:text-white">
          Nombre del Activo *
        </label>
        <input
          type="text"
          required
          value={formData.assetName}
          onChange={(e) => setFormData({ ...formData, assetName: e.target.value })}
          className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-emerald-500"
          placeholder="Ej: Apple Inc. (AAPL)"
        />
      </div>

      <div className="grid grid-cols-3 gap-4">
        {/* Cantidad */}
        <div>
          <label className="block text-sm font-semibold mb-2 text-gray-900 dark:text-white">
            Cantidad *
          </label>
          <input
            type="number"
            step="0.01"
            min="0"
            required
            value={formData.quantity}
            onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
            className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-emerald-500"
            placeholder="Unidades"
          />
        </div>

        {/* Precio de compra */}
        <div>
          <label className="block text-sm font-semibold mb-2 text-gray-900 dark:text-white">
            Precio Unitario *
          </label>
          <input
            type="number"
            step="0.01"
            min="0"
            required
            value={formData.purchasePrice}
            onChange={(e) => setFormData({ ...formData, purchasePrice: e.target.value })}
            className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-emerald-500"
            placeholder="$0.00"
          />
        </div>

        {/* Comisión */}
        <div>
          <label className="block text-sm font-semibold mb-2 text-gray-900 dark:text-white">
            Comisión
          </label>
          <input
            type="number"
            step="0.01"
            min="0"
            value={formData.commission}
            onChange={(e) => setFormData({ ...formData, commission: e.target.value })}
            className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-emerald-500"
            placeholder="$0.00"
          />
        </div>
      </div>

      {/* Cuenta utilizada */}
      <div>
        <label className="block text-sm font-semibold mb-2 text-gray-900 dark:text-white">
          Cuenta *
        </label>
        <select
          required
          value={formData.accountId}
          onChange={(e) => setFormData({ ...formData, accountId: e.target.value })}
          className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-emerald-500"
        >
          <option value="">Selecciona una cuenta</option>
          {accounts.map((account) => (
            <option key={account.id} value={account.id}>
              {account.name}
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
            className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-emerald-500"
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
            className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-emerald-500"
          />
        </div>
      </div>

      {/* Observaciones */}
      <div>
        <label className="block text-sm font-semibold mb-2 text-gray-900 dark:text-white">
          Observaciones
        </label>
        <textarea
          value={formData.observations}
          onChange={(e) => setFormData({ ...formData, observations: e.target.value })}
          className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-emerald-500 resize-none"
          rows={3}
          placeholder="Notas sobre la inversión..."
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
          className="flex-1 px-6 py-3 rounded-lg bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-semibold hover:from-emerald-700 hover:to-teal-700 shadow-lg"
        >
          📊 Registrar Inversión
        </motion.button>
      </div>
    </motion.form>
  );
}
