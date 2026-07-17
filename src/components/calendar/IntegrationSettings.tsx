/**
 * @file IntegrationSettings.tsx
 * @description Settings panel for managing calendar integrations
 * Enable/disable integrations, view sync status, manual sync
 */

'use client';

import React, { useState, useCallback } from 'react';
import {
  MODULE_COLORS,
  MODULE_ICONS,
  MODULE_LABELS,
  MODULE_DESCRIPTIONS,
  LinkedModuleType,
} from '@/types';

interface IntegrationSettingsProps {
  moduleIntegrations: Record<LinkedModuleType, boolean>;
  lastSyncDate?: string;
  onToggleIntegration: (moduleType: LinkedModuleType, enabled: boolean) => Promise<void>;
  onManualSync: (startDate: Date, endDate: Date) => Promise<void>;
  isSyncing?: boolean;
}

export const IntegrationSettings: React.FC<IntegrationSettingsProps> = ({
  moduleIntegrations,
  lastSyncDate,
  onToggleIntegration,
  onManualSync,
  isSyncing = false,
}) => {
  const [expanded, setExpanded] = useState(false);
  const [syncing, setSyncing] = useState(false);

  const modules: LinkedModuleType[] = ['tasks', 'habits', 'finance', 'university', 'crm', 'objectives'];

  const handleToggle = useCallback(
    async (module: LinkedModuleType) => {
      try {
        await onToggleIntegration(module, !moduleIntegrations[module]);
      } catch (error) {
        console.error(`Failed to toggle ${module}:`, error);
      }
    },
    [moduleIntegrations, onToggleIntegration]
  );

  const handleManualSync = useCallback(async () => {
    try {
      setSyncing(true);
      const today = new Date();
      const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
      const endOfMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0);
      await onManualSync(startOfMonth, endOfMonth);
    } catch (error) {
      console.error('Failed to sync:', error);
    } finally {
      setSyncing(false);
    }
  }, [onManualSync]);

  const enabledCount = Object.values(moduleIntegrations).filter(Boolean).length;

  const formatSyncDate = (dateStr?: string) => {
    if (!dateStr) return 'Nunca';
    const date = new Date(dateStr);
    return date.toLocaleDateString('es-CO', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="w-full rounded-lg border border-border bg-background">
      {/* Header */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-between p-4 hover:bg-muted/50 transition-colors"
      >
        <div className="flex items-center gap-3">
          <span className="text-xl">⚙️</span>
          <div className="text-left">
            <h3 className="font-semibold text-foreground">Configuración de Integraciones</h3>
            <p className="text-xs text-muted-foreground">
              {enabledCount} de {modules.length} módulos activos
            </p>
          </div>
        </div>
        <span className={`transition-transform ${expanded ? 'rotate-180' : ''}`}>▼</span>
      </button>

      {expanded && (
        <div className="border-t border-border p-4 space-y-4">
          {/* Sync Status */}
          <div className="rounded bg-muted/30 p-3">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold text-foreground">Última sincronización:</p>
                <p className="text-xs text-muted-foreground">{formatSyncDate(lastSyncDate)}</p>
              </div>
              <button
                onClick={handleManualSync}
                disabled={syncing || isSyncing}
                className="px-3 py-1 text-xs font-medium rounded bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {syncing || isSyncing ? 'Sincronizando...' : 'Sincronizar ahora'}
              </button>
            </div>
          </div>

          {/* Module Toggles */}
          <div className="space-y-3">
            <p className="text-xs font-semibold text-foreground">Módulos:</p>

            {modules.map((module) => {
              const isEnabled = moduleIntegrations[module];
              const color = MODULE_COLORS[module];
              const icon = MODULE_ICONS[module];
              const label = MODULE_LABELS[module];
              const description = MODULE_DESCRIPTIONS[module];

              return (
                <div
                  key={module}
                  className="flex items-center justify-between p-3 rounded border border-border/50 hover:border-border transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-lg">{icon}</span>
                    <div>
                      <p className="text-sm font-medium text-foreground">{label}</p>
                      <p className="text-xs text-muted-foreground">{description}</p>
                    </div>
                  </div>

                  {/* Toggle Switch */}
                  <button
                    onClick={() => handleToggle(module)}
                    disabled={syncing || isSyncing}
                    className={`
                      relative inline-flex h-6 w-11 items-center rounded-full
                      transition-colors disabled:opacity-50 disabled:cursor-not-allowed
                      ${isEnabled ? 'bg-green-500' : 'bg-muted'}
                    `}
                    style={{
                      backgroundColor: isEnabled ? color : undefined,
                    }}
                    aria-label={`Toggle ${label}`}
                  >
                    <span
                      className={`
                        inline-block h-4 w-4 transform rounded-full
                        bg-white transition-transform
                        ${isEnabled ? 'translate-x-6' : 'translate-x-1'}
                      `}
                    />
                  </button>
                </div>
              );
            })}
          </div>

          {/* Help Text */}
          <div className="rounded bg-blue-500/10 p-3 border border-blue-200/20">
            <p className="text-xs text-muted-foreground">
              <span className="font-semibold text-foreground">💡 Tip:</span> Los eventos deshabilitados
              se ocultarán del calendario pero seguirán vinculados a sus módulos.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default IntegrationSettings;
