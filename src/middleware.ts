/**
 * @file middleware.ts
 * @description Middleware para proteger rutas que requieren autenticación
 * Redirige a /auth/login si no hay sesión válida
 */

import { type NextRequest, NextResponse } from 'next/server';
import { createServerClient, type CookieOptions } from '@supabase/ssr';

/**
 * Rutas públicas que NO requieren autenticación
 */
const PUBLIC_ROUTES = ['/auth/login', '/auth/signup', '/auth/forgot-password', '/'];

/**
 * Rutas protegidas que SÍ requieren autenticación
 */
const PROTECTED_ROUTES = ['/dashboard', '/tasks', '/habits', '/calendar', '/finance', '/crm'];

export async function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname;

  // Si es una ruta pública, permitir
  if (PUBLIC_ROUTES.some(route => path === route || path.startsWith(route + '/'))) {
    return NextResponse.next();
  }

  // Si es una ruta protegida, validar sesión
  if (PROTECTED_ROUTES.some(route => path.startsWith(route))) {
    const response = NextResponse.next();

    // Crear cliente de Supabase
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL || '',
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '',
      {
        cookies: {
          getAll() {
            return request.cookies.getAll();
          },
          setAll(cookiesToSet) {
            cookiesToSet.forEach(({ name, value, options }) => {
              response.cookies.set(name, value, options);
            });
          },
        },
      }
    );

    // Obtener sesión
    const {
      data: { session },
    } = await supabase.auth.getSession();

    // Si no hay sesión, redirigir a login
    if (!session) {
      return NextResponse.redirect(new URL('/auth/login', request.url));
    }

    return response;
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|manifest.json).*)',
  ],
};
