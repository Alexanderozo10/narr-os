/**
 * @file api/notifications/route.ts
 * @description Endpoint API para manejar notificaciones
 */

import { createServerClient, type CookieOptions } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { NextRequest, NextResponse } from 'next/server';

/**
 * GET /api/notifications
 * Obtener notificaciones del usuario autenticado
 */
export async function GET(request: NextRequest) {
  try {
    console.log('📥 Obteniendo notificaciones desde API');

    const cookieStore = await cookies();

    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL || '',
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '',
      {
        cookies: {
          getAll() {
            return cookieStore.getAll();
          },
          setAll(cookiesToSet) {
            try {
              cookiesToSet.forEach(({ name, value, options }) =>
                cookieStore.set(name, value, options as CookieOptions)
              );
            } catch {
              // Ignorar
            }
          },
        },
      }
    );

    // Obtener usuario autenticado
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      console.warn('⚠️ Usuario no autenticado');
      return NextResponse.json({
        success: true,
        data: [],
        count: 0,
      });
    }

    console.log('📥 Usuario:', user.id);
    console.log('📥 Tipo de user.id:', typeof user.id);

    // Primero: obtener TODAS las notificaciones (sin filtro)
    const { data: allData, error: allError } = await supabase
      .from('notifications')
      .select('*')
      .limit(10);

    console.log('📊 TODAS las notificaciones:', allData?.length || 0);

    // Segundo: obtener solo las del usuario
    const { data, error } = await supabase
      .from('notifications')
      .select('*')
      .eq('user_id', user.id)
      .eq('is_dismissed', false)
      .order('created_at', { ascending: false })
      .limit(50);

    if (error) {
      console.error('❌ Error Supabase:', error);
      console.error('📋 Detalles:', {
        message: error.message,
        code: error.code,
        details: error.details,
      });
      // Retornar array vacío pero sin error HTTP
      return NextResponse.json({
        success: true,
        data: [],
        count: 0,
        error: error.message,
        debug: { userId: user.id },
      });
    }

    console.log('✅ Notificaciones obtenidas:', data?.length || 0);
    if (data && data.length > 0) {
      console.log('📋 Primera notificación:', data[0]);
    }

    return NextResponse.json({
      success: true,
      data: data || [],
      count: data?.length || 0,
    });
  } catch (error: any) {
    console.error('❌ Error en API:', error);
    return NextResponse.json({
      success: true,
      data: [],
      count: 0,
      error: error?.message,
    });
  }
}

/**
 * POST /api/notifications
 * Crear una nueva notificación
 */
export async function POST(request: NextRequest) {
  try {
    const cookieStore = await cookies();

    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL || '',
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '',
      {
        cookies: {
          getAll() {
            return cookieStore.getAll();
          },
          setAll(cookiesToSet) {
            try {
              cookiesToSet.forEach(({ name, value, options }) =>
                cookieStore.set(name, value, options as CookieOptions)
              );
            } catch {
              // Ignorar error en servidor
            }
          },
        },
      }
    );

    // Obtener usuario autenticado
    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user) {
      return NextResponse.json({ error: 'No autenticado' }, { status: 401 });
    }

    const body = await request.json();

    console.log('📨 Creando notificación:', body.title);

    const { data, error } = await supabase
      .from('notifications')
      .insert([
        {
          user_id: user.id,
          type: body.type,
          title: body.title,
          message: body.message,
          category: body.category,
          related_id: body.related_id,
          action_url: body.action_url,
          expires_at: body.expires_at,
          is_read: false,
          is_dismissed: false,
        },
      ])
      .select()
      .single();

    if (error) {
      console.error('❌ Error creando notificación:', error.message);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    console.log('✅ Notificación creada');

    return NextResponse.json({ success: true, data }, { status: 201 });
  } catch (error: any) {
    console.error('❌ Error en API POST:', error);
    return NextResponse.json(
      { error: error?.message || 'Error interno' },
      { status: 500 }
    );
  }
}

/**
 * PUT /api/notifications/[id]
 * Actualizar notificación
 */
export async function PUT(request: NextRequest) {
  try {
    const cookieStore = await cookies();

    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL || '',
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '',
      {
        cookies: {
          getAll() {
            return cookieStore.getAll();
          },
          setAll(cookiesToSet) {
            try {
              cookiesToSet.forEach(({ name, value, options }) =>
                cookieStore.set(name, value, options as CookieOptions)
              );
            } catch {
              // Ignorar error en servidor
            }
          },
        },
      }
    );

    // Obtener usuario autenticado
    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user) {
      return NextResponse.json({ error: 'No autenticado' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    const body = await request.json();

    if (!id) {
      return NextResponse.json({ error: 'ID requerido' }, { status: 400 });
    }

    const { data, error } = await supabase
      .from('notifications')
      .update(body)
      .eq('id', id)
      .eq('user_id', user.id)
      .select()
      .single();

    if (error) {
      console.error('❌ Error actualizando:', error.message);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true, data });
  } catch (error: any) {
    console.error('❌ Error en API PUT:', error);
    return NextResponse.json(
      { error: error?.message || 'Error interno' },
      { status: 500 }
    );
  }
}

/**
 * DELETE /api/notifications/[id]
 * Eliminar notificación
 */
export async function DELETE(request: NextRequest) {
  try {
    const cookieStore = await cookies();

    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL || '',
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '',
      {
        cookies: {
          getAll() {
            return cookieStore.getAll();
          },
          setAll(cookiesToSet) {
            try {
              cookiesToSet.forEach(({ name, value, options }) =>
                cookieStore.set(name, value, options as CookieOptions)
              );
            } catch {
              // Ignorar error en servidor
            }
          },
        },
      }
    );

    // Obtener usuario autenticado
    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user) {
      return NextResponse.json({ error: 'No autenticado' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'ID requerido' }, { status: 400 });
    }

    const { error } = await supabase
      .from('notifications')
      .delete()
      .eq('id', id)
      .eq('user_id', user.id);

    if (error) {
      console.error('❌ Error eliminando:', error.message);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error('❌ Error en API DELETE:', error);
    return NextResponse.json(
      { error: error?.message || 'Error interno' },
      { status: 500 }
    );
  }
}
