/**
 * @file FilterBar.tsx
 * @description Advanced filter bar for CRM clients
 */

'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Filter, X } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/Button';
import { ClientStatus, ClientPriority, CRMFilters } from '@/types/crm';

interface FilterBarProps {
  onFilter: (filters: CRMFilters) => void;
  cities?: string[];
}

const statusOptions = Object.values(ClientStatus);
const priorityOptions = Object.values(ClientPriority);

export function FilterBar({ onFilter, cities = [] }: FilterBarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [filters, setFilters] = useState<CRMFilters>({});

  const handleStatusChange = (status: ClientStatus, checked: boolean) => {
    const newStatuses = checked
      ? [...(filters.status || []), status]
      : filters.status?.filter((s) => s !== status) || [];

    const newFilters = { ...filters, status: newStatuses.length > 0 ? newStatuses : undefined };
    setFilters(newFilters);
    onFilter(newFilters);
  };

  const handlePriorityChange = (priority: ClientPriority, checked: boolean) => {
    const newPriorities = checked
      ? [...(filters.priority || []), priority]
      : filters.priority?.filter((p) => p !== priority) || [];

    const newFilters = {
      ...filters,
      priority: newPriorities.length > 0 ? newPriorities : undefined,
    };
    setFilters(newFilters);
    onFilter(newFilters);
  };

  const handleCityChange = (city: string, checked: boolean) => {
    const newCities = checked
      ? [...(filters.city || []), city]
      : filters.city?.filter((c) => c !== city) || [];

    const newFilters = { ...filters, city: newCities.length > 0 ? newCities : undefined };
    setFilters(newFilters);
    onFilter(newFilters);
  };

  const handleClearFilters = () => {
    setFilters({});
    onFilter({});
  };

  const activeFilterCount = Object.values(filters).filter((v) => v).length;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <Button
          onClick={() => setIsOpen(!isOpen)}
          variant="outline"
          className="gap-2"
        >
          <Filter className="w-4 h-4" />
          Filters {activeFilterCount > 0 && `(${activeFilterCount})`}
        </Button>

        {activeFilterCount > 0 && (
          <Button
            onClick={handleClearFilters}
            variant="ghost"
            size="sm"
            className="text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
          >
            Clear all
          </Button>
        )}
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
          >
            <Card className="p-6 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-6">
              {/* Status Filter */}
              <div>
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-3">
                  Status
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {statusOptions.map((status) => (
                    <label key={status} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={filters.status?.includes(status) || false}
                        onChange={(e) => handleStatusChange(status, e.target.checked)}
                        className="rounded border-slate-300 text-primary focus:ring-primary"
                      />
                      <span className="text-sm text-slate-700 dark:text-slate-300 capitalize">
                        {status.replace('_', ' ')}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Priority Filter */}
              <div>
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-3">
                  Priority
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {priorityOptions.map((priority) => (
                    <label key={priority} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={filters.priority?.includes(priority) || false}
                        onChange={(e) => handlePriorityChange(priority, e.target.checked)}
                        className="rounded border-slate-300 text-primary focus:ring-primary"
                      />
                      <span className="text-sm text-slate-700 dark:text-slate-300 capitalize">
                        {priority}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* City Filter */}
              {cities.length > 0 && (
                <div>
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-3">
                    City
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-32 overflow-y-auto">
                    {cities.map((city) => (
                      <label key={city} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={filters.city?.includes(city) || false}
                          onChange={(e) => handleCityChange(city, e.target.checked)}
                          className="rounded border-slate-300 text-primary focus:ring-primary"
                        />
                        <span className="text-sm text-slate-700 dark:text-slate-300">
                          {city}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              )}
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
