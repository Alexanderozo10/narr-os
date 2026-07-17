'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { Movement } from '@/types/finance';
import { INCOME_CATEGORY_CONFIG, FREQUENCY_CONFIG } from '@/constants/finance';

interface IncomeFormProps {
  onSubmit: (movement: Movement) => void;
  onCancel: () => void;
  accounts: any[];
}

export function IncomeForm({ onSubmit, onCancel, accounts }: IncomeFormProps) {
  const [formData, setFormData] = useState({
    amount: '',
    accountId: '',
    category: 'salary',
    subcategory: '',
    date: new Date().toISOString().split('T')[0],
    time: new Date().toTimeString().slice(0, 5),
    description: '',
    tags: '',
    isRecurring: false,
    frequency: 'monthly' as const,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const movement: Movement = {
      id: `mov_${Date.now()}`,
      userId: 'user-1', // Reemplazar con usuario real
      type: 'income',
      amount: parseFloat(formData.amount),
      accountId: formData.accountId,
      category: formData.category,
      subcategory: formData.subcategory,
      date: new Date(`${formData.date}T${formData.time}`),
      description: formData.description,
      tags: formData.tags.split(',').filter(t => t.trim()),
      isRecurring: formData.isRecurring,
      frequency: formData.isRecurring ? formData.frequency : undefined,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    onSubmit(movement);
  };

  const categoryOptions = Object.entries(INCOME_CATEGORY_CONFIG).map(([key, config]) => ({
    id: key,
    emoji: config.emoji,
    label: config.label,
  }));

  return (
    <motion.form
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      onSubmit={handleSubmit}
      className="space-y-6"
    >
      {/* Monto */}
      <div>
        <label className="block text-sm font-semibold mb-2 text-gray-900 dark:text-white">
          Monto *
        </label>
        <div className="relative">
          <span className="absolute left-4 top-3 text-gray-600 dark:text-gray-400 text-xl">
            $
          </span>
          <input
            type="number"
            step="0.01"
            min="0"
            required
            value={formData.amount}
            onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
            className="w-full pl-8 pr-4 py-3 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
            placeholder="0.00"
          />
        </div>
      </div>

      {/* Cuenta destino */}
      <div>
        <label className="block text-sm font-semibold mb-2 text-gray-900 dark:text-white">
          Cuenta Destino *
        </label>
        <select
          required
          value={formData.accountId}
          onChange={(e) => setFormData({ ...formData, accountId: e.target.value })}
          className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
        >
          <option value="">Selecciona una cuenta</option>
          {accounts.map((account) => (
            <option key={account.id} value={account.id}>
              {account.name}
            </option>
          ))}
        </select>
      </div>

      {/* Categoría */}
      <div>
        <label className="block text-sm font-semibold mb-2 text-gray-900 dark:text-white">
          Categoría *
        </label>
        <select
          required
          value={formData.category}
          onChange={(e) => setFormData({ ...formData, category: e.target.value })}
          className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
        >
          {categoryOptions.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.emoji} {cat.label}
            </option>
          ))}
        </select>
      </div>

      {/* Subcategoría */}
      <div>
        <label className="block text-sm font-semibold mb-2 text-gray-900 dark:text-white">
          Subcategoría
        </label>
        <input
          type="text"
          value={formData.subcategory}
          onChange={(e) => setFormData({ ...formData, subcategory: e.target.value })}
          className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
          placeholder="Ej: Bonus de productividad"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        {/* Fecha */}
        <div>
          <label className="block text-sm font-semibold mb-2 text-gray-900 dark:text-white">
            Fecha *
          </label>
          <input
            type="date"
            required
            value={formData.date}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
            className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Hora */}
        <div>
          <label className="block text-sm font-semibold mb-2 text-gray-900 dark:text-white">
            Hora
          </label>
          <input
            type="time"
            value={formData.time}
            onChange={(e) => setFormData({ ...formData, time: e.target.value })}
            className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Descripción */}
      <div>
        <label className="block text-sm font-semibold mb-2 text-gray-900 dark:text-white">
          Descripción
        </label>
        <textarea
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 resize-none"
          rows={3}
          placeholder="Detalles del ingreso..."
        />
      </div>

      {/* Etiquetas */}
      <div>
        <label className="block text-sm font-semibold mb-2 text-gray-900 dark:text-white">
          Etiquetas
        </label>
        <input
          type="text"
          value={formData.tags}
          onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
          className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
          placeholder="Separadas por comas: trabajo, proyecto, bonus"
        />
      </div>

      {/* Movimiento Recurrente */}
      <div className="space-y-4">
        <label className="flex items-center gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={formData.isRecurring}
            onChange={(e) => setFormData({ ...formData, isRecurring: e.target.checked })}
            className="w-5 h-5 rounded border-gray-300 text-blue-600"
          />
          <span className="font-semibold text-gray-900 dark:text-white">
            ¿Es un movimiento recurrente?
          </span>
        </label>

        {formData.isRecurring && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="mt-4"
          >
            <label className="block text-sm font-semibold mb-2 text-gray-900 dark:text-white">
              Frecuencia
            </label>
            <select
              value={formData.frequency}
              onChange={(e) => setFormData({ ...formData, frequency: e.target.value as any })}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
            >
              {Object.entries(FREQUENCY_CONFIG).map(([key, config]) => (
                <option key={key} value={key}>
                  {config.label}
                </option>
              ))}
            </select>
          </motion.div>
        )}
      </div>

      {/* Buttons */}
      <div className="flex gap-4 pt-6 border-t border-gray-200 dark:border-slate-700">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          type="button"
          onClick={onCancel}
          className="flex-1 px-6 py-3 rounded-lg border border-gray-300 dark:border-slate-600 text-gray-900 dark:text-white font-semibold hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors"
        >
          Cancelar
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          type="submit"
          className="flex-1 px-6 py-3 rounded-lg bg-gradient-to-r from-green-600 to-emerald-600 text-white font-semibold hover:from-green-700 hover:to-emerald-700 transition-all shadow-lg"
        >
          ✓ Registrar Ingreso
        </motion.button>
      </div>
    </motion.form>
  );
}
