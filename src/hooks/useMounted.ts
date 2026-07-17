/**
 * @file useMounted.ts
 * @description Hook para saber si un componente está montado en el cliente.
 * Evita problemas de hidratación en Next.js.
 */

'use client';

import { useEffect, useState } from 'react';

/**
 * Hook que retorna true cuando el componente está montado en el cliente
 * Previene issues de hidratación en SSR
 * @returns true cuando está montado en el cliente
 */
export function useMounted(): boolean {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return mounted;
}
