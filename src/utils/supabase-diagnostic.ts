/**
 * @file supabase-diagnostic.ts
 * @description Utilidad de diagnóstico para verificar la configuración de Supabase
 */

import { createClient } from '@supabase/supabase-js';

/**
 * Ejecutar diagnóstico completo de Supabase
 */
export async function runSupabaseDiagnostic() {
  console.log('🔍 INICIANDO DIAGNÓSTICO DE SUPABASE...\n');

  // 1. Verificar variables de entorno
  console.log('📋 PASO 1: Verificar Variables de Entorno');
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl) {
    console.error('❌ NEXT_PUBLIC_SUPABASE_URL no está configurada');
  } else {
    console.log('✅ NEXT_PUBLIC_SUPABASE_URL:', supabaseUrl);
  }

  if (!supabaseAnonKey) {
    console.error('❌ NEXT_PUBLIC_SUPABASE_ANON_KEY no está configurada');
  } else {
    console.log('✅ NEXT_PUBLIC_SUPABASE_ANON_KEY:', 'Configurada (primeros 10 caracteres: ' + supabaseAnonKey.substring(0, 10) + '...)');
  }

  if (!supabaseUrl || !supabaseAnonKey) {
    console.error('\n❌ ERROR: Faltan credenciales de Supabase');
    return false;
  }

  // 2. Crear cliente
  console.log('\n📋 PASO 2: Crear Cliente de Supabase');
  try {
    const supabase = createClient(supabaseUrl, supabaseAnonKey);
    console.log('✅ Cliente de Supabase creado exitosamente');

    // 3. Verificar sesión
    console.log('\n📋 PASO 3: Verificar Sesión de Usuario');
    const {
      data: { session },
      error: sessionError,
    } = await supabase.auth.getSession();

    if (sessionError) {
      console.error('❌ Error obteniendo sesión:', sessionError);
    } else if (session) {
      console.log('✅ Sesión encontrada');
      console.log('   - User ID:', session.user.id);
      console.log('   - Email:', session.user.email);
      console.log('   - Auth Provider:', session.user.user_metadata?.provider || 'Unknown');
    } else {
      console.warn('⚠️ No hay sesión activa - Usuario no autenticado');
    }

    // 4. Verificar acceso a tablas
    console.log('\n📋 PASO 4: Verificar Acceso a Tablas');
    const userId = session?.user?.id;

    if (!userId) {
      console.warn('⚠️ No se puede verificar tablas sin userId. Usuario debe autenticarse primero.');
      return false;
    }

    // Verificar tabla: movements
    console.log('\n   Probando acceso a tabla: movements');
    const { data: movementsData, error: movementsError } = await supabase
      .from('movements')
      .select('count', { count: 'exact' })
      .eq('user_id', userId);

    if (movementsError) {
      console.error('   ❌ Error accediendo movements:', {
        message: movementsError.message,
        code: movementsError.code,
        status: (movementsError as any).status,
      });
    } else {
      console.log('   ✅ Tabla movements accesible');
    }

    // Verificar tabla: saving_goals
    console.log('\n   Probando acceso a tabla: saving_goals');
    const { data: goalsData, error: goalsError } = await supabase
      .from('saving_goals')
      .select('count', { count: 'exact' })
      .eq('user_id', userId);

    if (goalsError) {
      console.error('   ❌ Error accediendo saving_goals:', {
        message: goalsError.message,
        code: goalsError.code,
        status: (goalsError as any).status,
      });
    } else {
      console.log('   ✅ Tabla saving_goals accesible');
    }

    // Verificar tabla: accounts
    console.log('\n   Probando acceso a tabla: accounts');
    const { data: accountsData, error: accountsError } = await supabase
      .from('accounts')
      .select('count', { count: 'exact' })
      .eq('user_id', userId);

    if (accountsError) {
      console.error('   ❌ Error accediendo accounts:', {
        message: accountsError.message,
        code: accountsError.code,
        status: (accountsError as any).status,
      });
    } else {
      console.log('   ✅ Tabla accounts accesible');
    }

    console.log('\n✅ DIAGNÓSTICO COMPLETADO');
    return true;
  } catch (error: any) {
    console.error('❌ ERROR durante diagnóstico:', error);
    return false;
  }
}

/**
 * Verificar rápidamente si el usuario está autenticado
 */
export async function checkAuthStatus() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    console.error('❌ Credenciales de Supabase no configuradas');
    return null;
  }

  const supabase = createClient(supabaseUrl, supabaseAnonKey);
  const {
    data: { session },
  } = await supabase.auth.getSession();

  if (session) {
    console.log('✅ Usuario autenticado:', session.user.email);
    return session.user.id;
  } else {
    console.warn('⚠️ Usuario NO autenticado');
    return null;
  }
}
