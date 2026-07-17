/**
 * @file ConflictWarning.tsx
 * @description Component showing schedule conflicts and suggestions
 */

'use client';

import React from 'react';
import { EventConflict } from '@/types';

interface ConflictWarningProps {
  conflicts: EventConflict[];
  onResolve?: (conflictId: string) => Promise<void>;
  compact?: boolean;
}

export const ConflictWarning: React.FC<ConflictWarningProps> = ({
  conflicts,
  onResolve,
  compact = false,
}) => {
  if (!conflicts || conflicts.length === 0) return null;

  if (compact) {
    return (
      <div className="flex items-center gap-2 text-xs px-2 py-1 rounded bg-red-500/10 border border-red-200/20 text-red-600">
        <span className="text-sm">⚠️</span>
        <span className="font-medium">{conflicts.length} conflicto(s) detectado(s)</span>
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-red-200 bg-red-50 dark:bg-red-950/20 dark:border-red-900/30 p-4 space-y-3">
      {/* Header */}
      <div className="flex items-start gap-3">
        <span className="text-2xl flex-shrink-0">⚠️</span>
        <div>
          <h3 className="font-semibold text-red-900 dark:text-red-300">
            Conflictos de horario detectados
          </h3>
          <p className="text-sm text-red-800 dark:text-red-400 mt-1">
            Se encontraron {conflicts.length} solapamiento(s) con otros eventos.
          </p>
        </div>
      </div>

      {/* Conflicts List */}
      <div className="space-y-2">
        {conflicts.map((conflict, index) => (
          <div
            key={`${conflict.eventId}-${index}`}
            className="p-3 rounded border border-red-200 dark:border-red-900/30 bg-white dark:bg-red-950/10"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground">Conflicto #{index + 1}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  <span className="font-semibold text-foreground">Tipo:</span>{' '}
                  {conflict.conflictType === 'overlap' ? 'Solapamiento' : 'Adyacente'}
                </p>
                <p className="text-xs text-muted-foreground">
                  <span className="font-semibold text-foreground">Tiempo conflictivo:</span>{' '}
                  {conflict.startTime} - {conflict.endTime}
                </p>
              </div>

              {onResolve && (
                <button
                  onClick={() => onResolve(conflict.eventId)}
                  className="px-2 py-1 text-xs font-medium rounded bg-red-500 text-white hover:bg-red-600 transition-colors flex-shrink-0"
                >
                  Resolver
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Suggestions */}
      <div className="rounded bg-blue-50 dark:bg-blue-950/10 p-3 border border-blue-200 dark:border-blue-900/30">
        <p className="text-xs font-semibold text-blue-900 dark:text-blue-300 mb-2">💡 Sugerencias:</p>
        <ul className="text-xs text-blue-800 dark:text-blue-400 space-y-1 list-disc list-inside">
          <li>Mueve uno de los eventos a una hora diferente</li>
          <li>Combina eventos relacionados en uno solo</li>
          <li>Marca uno como "en pausa" o "no disponible"</li>
          <li>Revisa si necesitas realmente ambos eventos</li>
        </ul>
      </div>

      {/* Action Link */}
      <div className="flex gap-2">
        <button className="flex-1 px-3 py-2 text-sm font-medium rounded border border-red-300 dark:border-red-800 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors">
          Ver conflictos detallados
        </button>
      </div>
    </div>
  );
};

export default ConflictWarning;
