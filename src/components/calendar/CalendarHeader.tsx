/**
 * @file CalendarHeader.tsx
 * @description Hero premium del calendario con gradiente y jerarquía visual mejorada
 * Totalmente rediseñado para coincidir con Dashboard, Tareas, Finanzas y Hábitos
 */

'use client';

import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Search, Plus, Calendar } from 'lucide-react';
import { Button } from '@/components/ui';
import { ViewMode, MONTHS_IN_SPANISH } from '@/types';
import { motion } from 'framer-motion';

interface CalendarHeaderProps {
  selectedDate: Date;
  viewMode: ViewMode;
  onDateChange: (date: Date) => void;
  onViewChange: (view: ViewMode) => void;
  onSearch: (query: string) => void;
  onNewEvent: () => void;
  isLoading?: boolean;
}

export function CalendarHeader({
  selectedDate,
  viewMode,
  onDateChange,
  onViewChange,
  onSearch,
  onNewEvent,
  isLoading = false,
}: CalendarHeaderProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const handlePreviousMonth = () => {
    const newDate = new Date(selectedDate);
    newDate.setMonth(newDate.getMonth() - 1);
    onDateChange(newDate);
  };

  const handleNextMonth = () => {
    const newDate = new Date(selectedDate);
    newDate.setMonth(newDate.getMonth() + 1);
    onDateChange(newDate);
  };

  const handleToday = () => {
    onDateChange(new Date());
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onSearch(searchQuery);
    }
  };

  const monthYear = `${MONTHS_IN_SPANISH[selectedDate.getMonth()]} ${selectedDate.getFullYear()}`;

  const viewOptions: { value: ViewMode; label: string }[] = [
    { value: 'day', label: 'Día' },
    { value: 'week', label: 'Semana' },
    { value: 'month', label: 'Mes' },
    { value: 'agenda', label: 'Agenda' },
    { value: 'timeline', label: 'Timeline' },
  ];

  return (
    <div className="bg-gradient-to-br from-blue-50/50 via-background to-indigo-50/30 dark:from-blue-950/20 dark:via-background dark:to-indigo-950/20 border-b border-border/60 backdrop-blur-sm">
      {/* Hero Principal - Más altura y presencia */}
      <div className="px-8 py-10 space-y-6">
        {/* Título y Descripción */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="flex items-start gap-5"
        >
          {/* Icono grande con gradiente */}
          <motion.div
            whileHover={{ scale: 1.05, rotate: 5 }}
            className="p-3.5 bg-gradient-to-br from-blue-500/25 via-blue-600/20 to-indigo-600/20 dark:from-blue-400/30 dark:via-blue-500/25 dark:to-indigo-500/20 rounded-2xl ring-1 ring-blue-300/30 dark:ring-blue-400/20 shadow-lg shadow-blue-500/10"
          >
            <Calendar className="w-9 h-9 text-blue-600 dark:text-blue-400" />
          </motion.div>

          <div className="flex-1 pt-1">
            <motion.h1
              className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-600 dark:from-blue-300 dark:via-indigo-300 dark:to-blue-300 bg-clip-text text-transparent mb-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              Calendario Inteligente
            </motion.h1>
            <motion.p
              className="text-base text-muted-foreground dark:text-slate-400"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              Organiza tu tiempo, tareas, hábitos y eventos desde un solo lugar.
            </motion.p>
          </div>
        </motion.div>

        {/* Controles - Agrupados mejor */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.15 }}
          className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
        >
          {/* Navegación y Mes */}
          <div className="flex items-center gap-3">
            {/* Navegación de Mes */}
            <div className="flex items-center gap-1 bg-white/60 dark:bg-slate-800/60 backdrop-blur-md p-1.5 rounded-xl border border-border/80 shadow-sm hover:shadow-md transition-shadow">
              <motion.div whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.95 }}>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handlePreviousMonth}
                  disabled={isLoading}
                  className="hover:bg-slate-100 dark:hover:bg-slate-700 px-2.5"
                  title="Mes anterior"
                >
                  <ChevronLeft className="w-4 h-4" />
                </Button>
              </motion.div>

              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleToday}
                  disabled={isLoading}
                  className="hover:bg-blue-50 dark:hover:bg-slate-700 px-3.5 font-medium text-sm"
                >
                  Hoy
                </Button>
              </motion.div>

              <motion.div whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.95 }}>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleNextMonth}
                  disabled={isLoading}
                  className="hover:bg-slate-100 dark:hover:bg-slate-700 px-2.5"
                  title="Próximo mes"
                >
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </motion.div>

              <div className="h-5 w-px bg-border/40" />

              <span className="px-4 py-2 text-sm font-semibold text-foreground">
                {monthYear}
              </span>
            </div>
          </div>

          {/* Vistas + Acciones */}
          <div className="flex flex-wrap items-center gap-2.5">
            {/* Selector de vistas */}
            <div className="flex gap-1 bg-white/60 dark:bg-slate-800/60 backdrop-blur-md p-1.5 rounded-xl border border-border/80 shadow-sm">
              {viewOptions.map((option) => (
                <motion.div
                  key={option.value}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    variant={viewMode === option.value ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => onViewChange(option.value)}
                    disabled={isLoading}
                    className={`text-xs font-medium px-3 transition-all ${
                      viewMode === option.value
                        ? 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow-lg shadow-blue-500/30'
                        : 'hover:bg-slate-100 dark:hover:bg-slate-700'
                    }`}
                  >
                    {option.label}
                  </Button>
                </motion.div>
              ))}
            </div>

            {/* Buscar */}
            <div className="relative">
              {isSearchOpen ? (
                <motion.form
                  initial={{ opacity: 0, width: 0 }}
                  animate={{ opacity: 1, width: 'auto' }}
                  exit={{ opacity: 0, width: 0 }}
                  onSubmit={handleSearch}
                  className="flex gap-2"
                >
                  <input
                    type="text"
                    placeholder="Buscar eventos..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    autoFocus
                    className="px-3.5 py-2 rounded-lg border border-border bg-white dark:bg-slate-800 text-sm text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
                  />
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setIsSearchOpen(false)}
                    className="px-2 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    ✕
                  </motion.button>
                </motion.form>
              ) : (
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setIsSearchOpen(true)}
                    disabled={isLoading}
                    className="gap-2 hover:bg-slate-100 dark:hover:bg-slate-700"
                  >
                    <Search className="w-4 h-4" />
                    <span className="text-xs hidden sm:inline">Buscar</span>
                  </Button>
                </motion.div>
              )}
            </div>

            {/* Nuevo Evento - Botón Destacado */}
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                onClick={onNewEvent}
                disabled={isLoading}
                className="gap-2 bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white font-medium shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 transition-all px-4"
              >
                <Plus className="w-4 h-4" />
                <span className="hidden sm:inline">Nuevo Evento</span>
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
