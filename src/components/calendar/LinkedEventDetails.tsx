/**
 * @file LinkedEventDetails.tsx
 * @description Component showing details of a linked event and navigation to original module
 */

'use client';

import React, { useCallback } from 'react';
import { CalendarEvent, MODULE_ICONS, MODULE_LABELS, MODULE_COLORS, LinkedModuleType } from '@/types';
import EventTypeIndicator from './EventTypeIndicator';

interface LinkedEventDetailsProps {
  event: CalendarEvent;
  onGoToModule?: (moduleId: string, moduleType: string) => void;
  compact?: boolean;
}

export const LinkedEventDetails: React.FC<LinkedEventDetailsProps> = ({
  event,
  onGoToModule,
  compact = false,
}) => {
  const handleGoToModule = useCallback(() => {
    if (onGoToModule && event.linkedModuleId && event.linkedModuleType) {
      onGoToModule(event.linkedModuleId, event.linkedModuleType);
    }
  }, [event, onGoToModule]);

  if (!event.linkedModuleType) return null;

  const moduleType = event.linkedModuleType as LinkedModuleType;
  const color = MODULE_COLORS[moduleType];
  const icon = MODULE_ICONS[moduleType];
  const label = MODULE_LABELS[moduleType];

  if (compact) {
    return (
      <div className="flex items-center gap-2 text-sm">
        <span className="text-lg">{icon}</span>
        <span className="font-medium text-foreground">{label}</span>
        {onGoToModule && (
          <button
            onClick={handleGoToModule}
            className="ml-auto text-xs px-2 py-1 rounded bg-muted hover:bg-muted/80 text-muted-foreground hover:text-foreground transition-colors"
          >
            Ver →
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-border bg-muted/30 p-4 space-y-3">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-2xl">{icon}</span>
          <div>
            <p className="text-xs text-muted-foreground font-semibold">Vinculado a:</p>
            <p className="text-sm font-semibold text-foreground">{label}</p>
          </div>
        </div>
      </div>

      {/* Event Link */}
      <div
        className="p-3 rounded border border-border/50 hover:border-border transition-colors cursor-pointer"
        style={{
          backgroundColor: color + '15',
        }}
        onClick={handleGoToModule}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <p className="text-xs text-muted-foreground mb-1">Evento vinculado:</p>
            <p className="text-sm font-medium text-foreground truncate">{event.title}</p>
            {event.description && (
              <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{event.description}</p>
            )}
          </div>
          {onGoToModule && <span className="text-lg">→</span>}
        </div>
      </div>

      {/* Event Details */}
      <div className="grid grid-cols-2 gap-3 text-xs">
        {event.startDate && (
          <div>
            <p className="text-muted-foreground mb-1">Fecha:</p>
            <p className="font-medium text-foreground">
              {new Date(event.startDate).toLocaleDateString('es-CO', {
                month: 'short',
                day: 'numeric',
              })}
            </p>
          </div>
        )}

        {event.startTime && !event.isAllDay && (
          <div>
            <p className="text-muted-foreground mb-1">Hora:</p>
            <p className="font-medium text-foreground">{event.startTime}</p>
          </div>
        )}

        {event.priority && (
          <div>
            <p className="text-muted-foreground mb-1">Prioridad:</p>
            <p className="font-medium text-foreground capitalize">{event.priority}</p>
          </div>
        )}

        {event.status && (
          <div>
            <p className="text-muted-foreground mb-1">Estado:</p>
            <p className="font-medium text-foreground capitalize">{event.status}</p>
          </div>
        )}
      </div>

      {/* Module Info */}
      <div className="pt-2 border-t border-border/50">
        <p className="text-xs text-muted-foreground mb-2">
          Este evento está sincronizado con el módulo de {label.toLowerCase()}
        </p>

        {onGoToModule && event.linkedModuleId && (
          <button
            onClick={handleGoToModule}
            className="w-full px-3 py-2 rounded text-sm font-medium transition-colors"
            style={{
              backgroundColor: color + '20',
              color: color,
              border: `1px solid ${color}`,
            }}
            onMouseEnter={(e) => {
              (e.target as HTMLButtonElement).style.backgroundColor = color + '30';
            }}
            onMouseLeave={(e) => {
              (e.target as HTMLButtonElement).style.backgroundColor = color + '20';
            }}
          >
            Ir al módulo de {label.toLowerCase()}
          </button>
        )}
      </div>

      {/* Sync Info */}
      <div className="text-xs text-muted-foreground pt-2 border-t border-border/50">
        <p>
          Últimaactualización: {new Date(event.updatedAt).toLocaleDateString('es-CO', {
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
          })}
        </p>
      </div>
    </div>
  );
};

export default LinkedEventDetails;
