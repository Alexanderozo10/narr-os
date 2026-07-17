/**
 * @file providers.tsx
 * @description Proveedores de contexto global para toda la aplicación.
 * Incluye SessionInitProvider, AuthProvider, QueryClientProvider, Toaster, y otros proveedores necesarios.
 *
 * ORDEN IMPORTANTE:
 * 1. QueryClientProvider - React Query para caching
 * 2. SessionInitProvider - Obtiene la sesión
 * 3. AuthProvider - Mantiene el listener global
 * 4. Children y Toaster
 */

'use client';

import { useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'sonner';
import { AuthProvider } from '@/components/auth/AuthProvider';
import { SessionInitProvider } from '@/contexts/SessionInitContext';
import { SessionIndicator } from '@/components/debug/SessionIndicator';

interface ProvidersProps {
  children: React.ReactNode;
}

/**
 * Providers Component
 * @description Envuelve toda la aplicación con los proveedores necesarios
 *
 * QueryClientProvider - Proporciona instancia de QueryClient
 * SessionInitProvider - Obtiene la sesión antes de renderizar componentes
 * AuthProvider - Mantiene el listener global de autenticación
 */
export function Providers({ children }: ProvidersProps) {
  // Crear instancia de QueryClient una sola vez
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 60 * 1000, // 1 minuto
            gcTime: 10 * 60 * 1000, // 10 minutos (antiguo: cacheTime)
            retry: 1,
            refetchOnWindowFocus: true,
          },
        },
      })
  );

  return (
    <QueryClientProvider client={queryClient}>
      <SessionInitProvider>
        <AuthProvider>
          {children}
          <Toaster position="top-right" richColors />
          <SessionIndicator />
        </AuthProvider>
      </SessionInitProvider>
    </QueryClientProvider>
  );
}
