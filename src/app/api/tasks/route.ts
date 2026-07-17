/**
 * @file api/tasks/route.ts
 * @description Endpoints para tareas
 */

import { NextRequest, NextResponse } from 'next/server';
import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';

async function getAuthUser(request: NextRequest) {
  try {
    const cookieStore = await cookies();
    const allCookies = cookieStore.getAll();

    console.log('Cookies disponibles:', allCookies.map(c => c.name));

    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          getAll: () => allCookies,
          setAll: (cookiesToSet) => {
            cookiesToSet.forEach(({ name, value, options }) => {
              cookieStore.set(name, value, options);
            });
          },
        },
      }
    );

    const { data: { user }, error } = await supabase.auth.getUser();

    if (error) {
      console.error('Error al obtener usuario:', error.message);
    } else if (user) {
      console.log('Usuario autenticado:', user.id);
    } else {
      console.log('No hay usuario en sesion');
    }

    return { user, error: error?.message || null };
  } catch (err) {
    console.error('Error en getAuthUser:', err);
    return { user: null, error: 'Auth error' };
  }
}

async function getSupabaseClient() {
  const cookieStore = await cookies();
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll: () => cookieStore.getAll(),
        setAll: (cookiesToSet) => {
          cookiesToSet.forEach(({ name, value, options }) => {
            cookieStore.set(name, value, options);
          });
        },
      },
    }
  );
}

export async function GET(request: NextRequest) {
  try {
    const { user } = await getAuthUser(request);
    if (!user) return NextResponse.json({ success: true, data: [], count: 0 });

    const supabase = await getSupabaseClient();
    const { data: tasks, error } = await supabase
      .from('tasks')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error:', error);
      return NextResponse.json({ success: true, data: [], count: 0 });
    }

    return NextResponse.json({ success: true, data: tasks || [], count: tasks?.length || 0 });
  } catch (error) {
    console.error('Error:', error);
    return NextResponse.json({ success: false, error: 'Error' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    console.log('POST /api/tasks - Headers:', {
      authorization: request.headers.get('authorization')?.substring(0, 30) + '...',
      contentType: request.headers.get('content-type'),
    });

    const { user } = await getAuthUser(request);

    if (!user) {
      console.log('POST: No user found');
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }

    console.log('POST: Usuario autenticado:', user.id);

    const body = await request.json();
    const supabase = await getSupabaseClient();

    const { data: newTask, error } = await supabase
      .from('tasks')
      .insert([{
        user_id: user.id,
        title: body.title,
        description: body.description || null,
        status: body.status || 'pending',
        priority: body.priority || 'medium',
        due_date: body.due_date || null,
        category: body.category || 'personal',
        type: body.type || 'task',
        color: body.color || '#3b82f6',
        is_favorite: false,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      }])
      .select()
      .single();

    if (error) {
      console.error('Error:', error);
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({ success: true, data: newTask });
  } catch (error) {
    console.error('Error:', error);
    return NextResponse.json({ error: 'Error' }, { status: 500 });
  }
}
