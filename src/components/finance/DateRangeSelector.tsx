'use client';

import { motion } from 'framer-motion';
import { DateRange } from '@/hooks/finance/useFinancialMovements';
import { Calendar } from 'lucide-react';
import { useState } from 'react';

interface DateRangeSelectorProps {
  selectedRange: DateRange;
  onRangeChange: (range: DateRange) => void;
}

const presets = [
  { label: 'Hoy', type: 'today' as const },
  { label: 'Ayer', type: 'yesterday' as const },
  { label: 'Esta semana', type: 'week' as const },
  { label: 'Este mes', type: 'month' as const },
  { label: 'Últimos 30 días', type: '30days' as const },
  { label: 'Últimos 3 meses', type: '3months' as const },
  { label: 'Este año', type: 'year' as const },
];

export function DateRangeSelector({
  selectedRange,
  onRangeChange,
}: DateRangeSelectorProps) {
  const [showCustom, setShowCustom] = useState(false);
  const [customStart, setCustomStart] = useState('');
  const [customEnd, setCustomEnd] = useState('');

  const handlePresetClick = (type: DateRange['type']) => {
    onRangeChange({ type });
    setShowCustom(false);
  };

  const handleCustomSubmit = () => {
    if (customStart && customEnd) {
      onRangeChange({
        type: 'custom',
        startDate: new Date(customStart),
        endDate: new Date(customEnd),
      });
      setShowCustom(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col gap-4"
    >
      {/* Preset buttons */}
      <div className="flex flex-wrap gap-2">
        {presets.map((preset) => (
          <motion.button
            key={preset.type}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handlePresetClick(preset.type)}
            className={`px-4 py-2 rounded-lg font-medium text-sm transition-all ${
              selectedRange.type === preset.type
                ? 'bg-blue-600 text-white shadow-lg'
                : 'bg-gray-200 dark:bg-slate-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300'
            }`}
          >
            {preset.label}
          </motion.button>
        ))}

        {/* Custom button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowCustom(!showCustom)}
          className={`px-4 py-2 rounded-lg font-medium text-sm flex items-center gap-2 transition-all ${
            selectedRange.type === 'custom'
              ? 'bg-blue-600 text-white shadow-lg'
              : 'bg-gray-200 dark:bg-slate-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300'
          }`}
        >
          <Calendar size={16} />
          Personalizado
        </motion.button>
      </div>

      {/* Custom date picker */}
      {showCustom && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="flex gap-4 p-4 bg-gray-100 dark:bg-slate-800 rounded-lg"
        >
          <div className="flex-1">
            <label className="block text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300">
              Desde
            </label>
            <input
              type="date"
              value={customStart}
              onChange={(e) => setCustomStart(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white"
            />
          </div>

          <div className="flex-1">
            <label className="block text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300">
              Hasta
            </label>
            <input
              type="date"
              value={customEnd}
              onChange={(e) => setCustomEnd(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white"
            />
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleCustomSubmit}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 self-end"
          >
            Aplicar
          </motion.button>
        </motion.div>
      )}
    </motion.div>
  );
}
