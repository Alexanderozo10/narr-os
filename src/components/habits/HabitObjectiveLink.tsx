/**
 * @file HabitObjectiveLink.tsx
 * @description Componente para mostrar el objetivo vinculado a un hábito
 *
 * Muestra:
 * - Nombre del objetivo
 * - Barra de progreso
 * - Porcentaje de avance
 * - Opción para desvincular
 */

import React, { useEffect, useState } from 'react';
import { Trash2, TrendingUp } from 'lucide-react';
import { supabase } from '@/lib/supabase-client';
import * as habitIntegration from '@/services/habits/habitIntegrationService';

interface HabitObjectiveLinkProps {
  habitId: string;
  targetObjectiveId?: string;
  onUnlink?: (habitId: string) => void;
  isLoading?: boolean;
}

interface Objective {
  id: string;
  title: string;
  description?: string;
  progress: number;
  targetValue?: number;
}

export const HabitObjectiveLink: React.FC<HabitObjectiveLinkProps> = ({
  habitId,
  targetObjectiveId,
  onUnlink,
  isLoading = false,
}) => {
  const [objective, setObjective] = useState<Objective | null>(null);
  const [isLoadingObjective, setIsLoadingObjective] = useState(false);
  const [isUnlinking, setIsUnlinking] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Cargar datos del objetivo
  useEffect(() => {
    if (!targetObjectiveId) {
      setObjective(null);
      return;
    }

    const loadObjective = async () => {
      try {
        setIsLoadingObjective(true);
        const { data, error: err } = await supabase
          .from('objectives')
          .select('id, title, description, progress, target_value')
          .eq('id', targetObjectiveId)
          .single();

        if (err) throw err;

        setObjective({
          id: data.id,
          title: data.title,
          description: data.description,
          progress: data.progress || 0,
          targetValue: data.target_value,
        });
        setError(null);
      } catch (err: any) {
        console.error('Error loading objective:', err);
        setError(err.message);
      } finally {
        setIsLoadingObjective(false);
      }
    };

    loadObjective();
  }, [targetObjectiveId]);

  const handleUnlink = async () => {
    try {
      setIsUnlinking(true);
      await habitIntegration.unlinkHabitFromObjective(habitId);
      setObjective(null);
      onUnlink?.(habitId);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsUnlinking(false);
    }
  };

  // Si no hay objetivo vinculado
  if (!targetObjectiveId) {
    return null;
  }

  // Loading state
  if (isLoadingObjective) {
    return (
      <div className="rounded-lg border border-border bg-card/50 p-3 animate-pulse">
        <div className="h-4 bg-muted rounded w-3/4 mb-2"></div>
        <div className="h-3 bg-muted rounded w-1/2"></div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="rounded-lg border border-red-200 bg-red-50 dark:bg-red-950 p-3">
        <p className="text-sm text-red-600 dark:text-red-400">
          Error cargando objetivo: {error}
        </p>
      </div>
    );
  }

  // No objective found
  if (!objective) {
    return null;
  }

  return (
    <div className="rounded-lg border border-border bg-gradient-to-r from-blue-50 to-transparent dark:from-blue-950/20 dark:to-transparent p-3 space-y-2">
      {/* Header */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2 flex-1 min-w-0">
          <TrendingUp className="h-4 w-4 text-blue-600 dark:text-blue-400 flex-shrink-0" />
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-foreground truncate">
              {objective.title}
            </p>
            {objective.description && (
              <p className="text-xs text-muted-foreground truncate">
                {objective.description}
              </p>
            )}
          </div>
        </div>

        {/* Unlink button */}
        <button
          onClick={handleUnlink}
          disabled={isUnlinking || isLoading}
          className="p-1.5 rounded-md hover:bg-red-100 dark:hover:bg-red-900/30 text-red-600 dark:text-red-400 transition-colors disabled:opacity-50"
          title="Desvincular objetivo"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>

      {/* Progress bar */}
      <div className="space-y-1">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-muted-foreground">Progreso</span>
          <span className="text-xs font-semibold text-blue-600 dark:text-blue-400">
            {Math.round(objective.progress)}%
          </span>
        </div>
        <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-blue-500 to-blue-600 rounded-full transition-all duration-300"
            style={{ width: `${Math.min(100, objective.progress)}%` }}
          ></div>
        </div>
      </div>

      {/* Message */}
      <p className="text-xs text-muted-foreground">
        {objective.progress >= 100
          ? '🎉 ¡Objetivo alcanzado!'
          : `Avanza automáticamente cuando completas este hábito`}
      </p>
    </div>
  );
};

export default HabitObjectiveLink;
