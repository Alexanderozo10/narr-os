/**
 * @file auth/callback/page.tsx
 * @description Página de callback para OAuth (Google Sign In)
 * Supabase redirige aquí después de que el usuario se autentica
 */

'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase-client';

export default function AuthCallbackPage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const handleCallback = async () => {
      try {
        console.log('🔐 [Callback] Procesando callback de OAuth...');

        // Dejar que Supabase procese el callback desde la URL
        const { data, error: err } = await supabase.auth.getSession();

        if (err) {
          console.error('❌ [Callback] Error al procesar callback:', err);
          setError(err.message);
          return;
        }

        console.log('✅ [Callback] Sesión establecida. Redirigiendo a dashboard...');

        // Redirigir al dashboard
        router.push('/dashboard/finance');
      } catch (err: any) {
        console.error('❌ [Callback] Error inesperado:', err);
        setError(err.message || 'Error procesando autenticación');
      } finally {
        setLoading(false);
      }
    };

    handleCallback();
  }, [router]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
      <div className="text-center">
        {loading ? (
          <>
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-sky-500 mx-auto mb-4"></div>
            <p className="text-gray-600 dark:text-gray-400">Procesando autenticación...</p>
          </>
        ) : error ? (
          <>
            <div className="text-red-500 text-3xl mb-4">❌</div>
            <p className="text-gray-900 dark:text-gray-100 mb-2">Error al autenticar</p>
            <p className="text-red-500 text-sm">{error}</p>
          </>
        ) : null}
      </div>
    </div>
  );
}
