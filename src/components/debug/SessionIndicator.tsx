/**
 * @file SessionIndicator.tsx
 * @description Indicador visual minimalista del estado de la sesión
 * Muestra SOLO el estado actual de forma simple
 */

'use client';

import { useSessionInit } from '@/contexts/SessionInitContext';

export function SessionIndicator() {
  const { isSessionInitialized } = useSessionInit();

  return (
    <div className="fixed bottom-4 right-4 z-50 flex items-center gap-2 text-sm font-mono">
      {/* Punto indicador */}
      <div
        className={`w-3 h-3 rounded-full ${
          isSessionInitialized
            ? 'bg-green-500 animate-pulse'
            : 'bg-yellow-500 animate-spin'
        }`}
      />

      {/* Texto estado */}
      <span
        className={
          isSessionInitialized ? 'text-green-400' : 'text-yellow-400'
        }
      >
        {isSessionInitialized ? 'Sesión OK' : 'Iniciando...'}
      </span>
    </div>
  );
}
