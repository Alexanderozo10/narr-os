'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase-client';

export function DebugAuth() {
  const [info, setInfo] = useState<string>('Cargando...');

  useEffect(() => {
    const checkAuth = async () => {
      console.log('🔍 === INICIANDO DEBUG DE AUTENTICACIÓN ===');

      // 1. Verificar localStorage
      const token = localStorage.getItem('sb-auth-token');
      console.log('📦 localStorage sb-auth-token:', token ? '✅ EXISTS' : '❌ NOT FOUND');

      // 2. Verificar sessionStorage
      const sessToken = sessionStorage.getItem('sb-auth-token');
      console.log('📦 sessionStorage sb-auth-token:', sessToken ? '✅ EXISTS' : '❌ NOT FOUND');

      // 3. Obtener sesión actual
      const { data: { session }, error } = await supabase.auth.getSession();
      console.log('📡 supabase.auth.getSession():', {
        session: session ? '✅ FOUND' : '❌ NULL',
        userId: session?.user?.id || 'NO_ID',
        email: session?.user?.email || 'NO_EMAIL',
        error: error?.message || 'NO_ERROR',
      });

      // 4. Verificar listener
      console.log('📡 Iniciando onAuthStateChange listener...');
      const { data } = supabase.auth.onAuthStateChange((event, session) => {
        console.log('🔐 onAuthStateChange triggered:', {
          event,
          session: session ? '✅' : '❌',
          userId: session?.user?.id || 'NULL',
        });
      });

      setInfo(`
Session: ${session ? '✅ FOUND' : '❌ NULL'}
UserID: ${session?.user?.id || 'NONE'}
Email: ${session?.user?.email || 'NONE'}
localStorage token: ${token ? '✅' : '❌'}
      `);
    };

    checkAuth();
  }, []);

  return (
    <div className="fixed bottom-4 right-4 bg-gray-900 text-white p-4 rounded text-xs font-mono whitespace-pre max-w-sm">
      {info}
    </div>
  );
}
