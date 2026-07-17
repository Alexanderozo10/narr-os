/**
 * @file ModuleFilterBar.tsx
 * @description Component for filtering calendar events by module type
 * Allows users to show/hide events from different modules (tasks, habits, etc)
 */

'use client';

import React, { useCallback } from 'react';
import {
  MODULE_COLORS,
  MODULE_ICONS,
  MODULE_LABELS,
  LinkedModuleType,
} from '@/types';

interface ModuleFilterBarProps {
  moduleIntegrations: Record<LinkedModuleType, boolean>;
  eventCounts: Record<LinkedModuleType, number>;
  onToggle: (moduleType: LinkedModuleType, enabled: boolean) => Promise<void>;
  isLoading?: boolean;
}

export const ModuleFilterBar: React.FC<ModuleFilterBarProps> = ({
  moduleIntegrations,
  eventCounts,
  onToggle,
  isLoading = false,
}) => {
  const modules: LinkedModuleType[] = ['tasks', 'habits', 'finance', 'university', 'crm', 'objectives'];

  const handleToggle = useCallback(
    async (module: LinkedModuleType) => {
      try {
        await onToggle(module, !moduleIntegrations[module]);
      } catch (error) {
        console.error(`Failed to toggle ${module}:`, error);
      }
    },
    [moduleIntegrations, onToggle]
  );

  return (
    <div className="flex flex-wrap gap-2 p-4 bg-background rounded-lg border border-border">
      <div className="flex items-center gap-2 mr-4">
        <span className="text-sm font-semibold text-foreground">Filtrar por módulo:</span>
      </div>

      {modules.map((module) => {
        const isEnabled = moduleIntegrations[module];
        const count = eventCounts[module] || 0;
        const color = MODULE_COLORS[module];
        const icon = MODULE_ICONS[module];
        const label = MODULE_LABELS[module];

        return (
          <button
            key={module}
            onClick={() => handleToggle(module)}
            disabled={isLoading}
            className={`
              flex items-center gap-2 px-3 py-2 rounded-full transition-all
              ${
                isEnabled
                  ? 'bg-opacity-20 ring-2 ring-offset-2 ring-offset-background'
                  : 'bg-opacity-0 opacity-50 hover:opacity-70'
              }
            `}
            style={{
              backgroundColor: isEnabled ? color + '33' : 'transparent',
              borderColor: color,
              color: isEnabled ? color : 'currentColor',
            }}
            title={`${label}: ${count} eventos`}
          >
            <span className="text-lg">{icon}</span>
            <span className="text-xs font-medium">{label}</span>
            {count > 0 && (
              <span className="ml-1 inline-flex items-center justify-center w-5 h-5 text-xs font-bold rounded-full bg-foreground/10">
                {count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
};

export default ModuleFilterBar;
