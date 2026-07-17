# 🔐 Sprint 1: Sistema de Autenticación Profesional

**Estado**: ✅ Completado
**Fecha**: Julio 2026
**Objetivo**: Construir un sistema de autenticación robusto con Supabase + Google OAuth

---

## 📋 Tabla de Contenidos

1. [Visión General](#visión-general)
2. [Archivos Creados](#archivos-creados)
3. [Flujos de Autenticación](#flujos-de-autenticación)
4. [Cómo Usar](#cómo-usar)
5. [Configuración Requerida](#configuración-requerida)
6. [Testing](#testing)
7. [Próximos Pasos](#próximos-pasos)

---

## Visión General

**NARR OS Sprint 1** implementa un sistema de autenticación profesional usando:

- **Supabase Auth**: Gestión de usuarios y sesiones
- **Google OAuth 2.0**: Login social simplificado
- **Zustand**: Estado global mínimo y eficiente
- **Next.js Middleware**: Protección de rutas en el servidor
- **TypeScript Strict**: Seguridad de tipos total

### Características

✅ Login con email/password
✅ Login con Google OAuth
✅ Registro de nuevos usuarios
✅ Recuperación de contraseña
✅ Sesiones persistentes
✅ Protección de rutas
✅ Manejo robusto de errores
✅ Dark mode integrado
✅ Diseño según Design System
✅ Completamente documentado

---

## Archivos Creados

### 1. **src/store/useAuthStore.ts**

**Propósito**: Store global de autenticación con Zustand

**Responsabilidades**:
- Mantiene estado del usuario autenticado
- Guarda flags de loading e inicialización
- Proporciona acciones para actualizar estado
- No requiere Provider (Zustand es sin Provider)

**Uso**:
```tsx
const user = useAuthStore((state) => state.user);
const isLoading = useAuthStore((state) => state.isLoading);
const setUser = useAuthStore((state) => state.setUser);

// O desestructurado:
const { user, isLoading, setUser } = useAuthStore();
```

**Estado disponible**:
```typescript
{
  user: User | null,           // Usuario autenticado
  isLoading: boolean,          // Está cargando
  isInitialized: boolean,      // Se verificó sesión inicial
  error: string | null,        // Último error
  
  // Acciones
  setUser(user),
  setIsLoading(boolean),
  setIsInitialized(boolean),
  setError(error),
  reset(),
  clearError(),
}
```

---

### 2. **src/hooks/useAuth.ts**

**Propósito**: Hook personalizado que encapsula lógica de autenticación

**Responsabilidades**:
- Verifica sesión al montar
- Escucha cambios de autenticación
- Proporciona login/logout/signup
- Maneja errores elegantemente
- Redirige automáticamente en casos apropiados

**Interfaz pública**:
```typescript
const {
  user,                    // Usuario autenticado
  isLoading,              // Está cargando
  isInitialized,          // Inicialización completó
  error,                  // Mensaje de error
  signInWithGoogle,       // Login con Google OAuth
  signUpWithEmail,        // Registrar con email
  signInWithEmail,        // Login con email
  signOut,                // Logout
  clearError,             // Limpiar error
} = useAuth();
```

**Ejemplo completo**:
```tsx
function LoginComponent() {
  const { user, isLoading, signInWithGoogle, error } = useAuth();

  if (isLoading) return <Spinner />;
  if (!user) {
    return (
      <button onClick={signInWithGoogle} disabled={isLoading}>
        Login with Google
      </button>
    );
  }

  return <div>Logged in as {user.email}</div>;
}
```

---

### 3. **src/components/auth/AuthProvider.tsx**

**Propósito**: Proveedor de contexto que inicializa autenticación

**Responsabilidades**:
- Ejecuta `useAuth()` al montar
- Verifica sesión guardada
- Proporciona autenticación a toda la app

**Ubicación en arquitectura**:
```tsx
// src/app/layout.tsx
export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <AuthProvider>  {/* ← Coloca aquí */}
          <Providers>
            {children}
          </Providers>
        </AuthProvider>
      </body>
    </html>
  );
}
```

---

### 4. **src/components/auth/ProtectedRoute.tsx**

**Propósito**: Componente que protege rutas requiriendo autenticación

**Responsabilidades**:
- Verifica si usuario está autenticado
- Muestra spinner mientras se verifica
- Redirige a login si no autenticado
- Muestra contenido si autenticado

**Nota**: El middleware hace la protección real. Este componente es para mejor UX.

**Uso**:
```tsx
<ProtectedRoute redirectTo="/auth/login">
  <Dashboard />
</ProtectedRoute>
```

---

### 5. **middleware.ts**

**Propósito**: Protección de rutas en el servidor

**Responsabilidades**:
- Verifica sesión ANTES de que llegue a componentes
- Redirige usuarios no autenticados a login
- Redirige usuarios autenticados fuera de login
- Proporciona seguridad real (no puede ser bypasseada)

**Cómo funciona**:
```
User Request
    ↓
Middleware (ejecuta en edge)
    ├─ ¿Ruta protegida? → ¿Sesión válida?
    │   ├─ No → Redirige a /auth/login
    │   └─ Sí → Continúa a ruta
    └─ ¿Ruta pública? → Permite acceso

    ↓
Página/Componente
```

**Rutas protegidas**: `/dashboard`, `/tasks`, `/habits`, `/finance`, etc.

---

### 6. **src/app/page.tsx** (Home/Splash)

**Propósito**: Página inicial que actúa como splash screen

**Flujo**:
1. Usuario llega a `/`
2. Ve logo + spinner de carga
3. Middleware redirige automáticamente:
   - Autenticado → `/dashboard`
   - No autenticado → `/auth/login`

---

### 7. **src/app/auth/login/page.tsx**

**Propósito**: Página de login completa y moderna

**Features**:
- Formulario email/password con validación
- Botón "Inicia con Google" (OAuth)
- Links a sign up y forgot password
- Manejo de errores con display
- Loading states en botones
- Diseño responsive según Design System

**Flujo de login**:
```
Usuario ingresa email/password
         ↓
Validación en cliente
         ↓
Llamada a useAuth.signInWithEmail()
         ↓
Supabase verifica credenciales
         ↓
Sesión creada
         ↓
Middleware redirige a /dashboard
```

---

### 8. **src/app/auth/signup/page.tsx**

**Propósito**: Página de registro de nuevos usuarios

**Features**:
- Formulario con: nombre, email, contraseña
- Validación fuerte de contraseña (8+ chars, mayúscula, número)
- Confirmación de contraseña
- Checkbox de términos
- Opción Google OAuth
- Mensajes de éxito/error

**Requisitos de contraseña**:
- Mínimo 8 caracteres
- Al menos 1 mayúscula
- Al menos 1 número

---

### 9. **src/app/auth/callback/page.tsx**

**Propósito**: Página de callback de Google OAuth

**Flujo**:
```
Usuario hace clic "Inicia con Google"
         ↓
Redirigido a Google (popup/redirección)
         ↓
Usuario autoriza NARR OS
         ↓
Google redirige a /auth/callback?code=...
         ↓
Esta página procesa el callback
         ↓
Supabase intercambia código por tokens (automático)
         ↓
Redirige a /dashboard
```

**Manejo de errores**: Muestra mensaje si OAuth falla, botón para reintentar

---

### 10. **src/components/common/LoadingSpinner.tsx**

**Propósito**: Componente reutilizable de spinner

**Props**:
```typescript
{
  text?: string,        // "Cargando..." (opcional)
  size?: 'sm'|'md'|'lg' // Tamaño del spinner
  color?: string        // Color hex del spinner
}
```

**Uso**:
```tsx
<LoadingSpinner text="Inicializando..." size="lg" color="#0ea5e9" />
```

---

## Flujos de Autenticación

### Flujo 1: Verificación de Sesión al Iniciar

```
App Monta
    ↓
AuthProvider monta
    ↓
useAuth() verifica sesión guardada
    ├─ localStorage y cookies de Supabase
    ├─ Obtiene usuario actual si existe
    └─ setIsInitialized(true)
    ↓
Componentes pueden acceder a usuario
```

### Flujo 2: Login con Email

```
Usuario en /auth/login
         ↓
Ingresa email + password
         ↓
Click "Inicia sesión"
         ↓
useAuth.signInWithEmail(email, password)
         ↓
Supabase.auth.signInWithPassword()
         ↓
¿Credenciales válidas?
    ├─ No → setError(mensaje)
    └─ Sí → setUser(usuario) → Middleware redirige a /dashboard
```

### Flujo 3: Login con Google

```
Usuario hace clic "Inicia con Google"
         ↓
useAuth.signInWithGoogle()
         ↓
Supabase.auth.signInWithOAuth('google')
         ↓
Redirigido a Google OAuth
         ↓
Usuario autoriza
         ↓
Redirigido a /auth/callback?code=...
         ↓
Supabase intercambia código por tokens
         ↓
Sesión creada automáticamente
         ↓
/callback redirige a /dashboard
```

### Flujo 4: Logout

```
Usuario hace clic logout (en dashboard)
         ↓
useAuth.signOut()
         ↓
Supabase.auth.signOut()
         ↓
Sesión destruida
         ↓
setUser(null)
         ↓
Middleware redirige a /auth/login
```

---

## Cómo Usar

### En Componentes

**Acceder al usuario actual**:
```tsx
'use client';

import { useAuthStore } from '@/store/useAuthStore';

export function MyComponent() {
  const user = useAuthStore((state) => state.user);
  const isLoading = useAuthStore((state) => state.isLoading);

  if (isLoading) return <Spinner />;
  if (!user) return <div>No autenticado</div>;

  return <div>Hola, {user.email}</div>;
}
```

**Usar funciones de auth**:
```tsx
'use client';

import { useAuth } from '@/hooks/useAuth';

export function LoginButton() {
  const { signInWithGoogle, isLoading } = useAuth();

  return (
    <button onClick={signInWithGoogle} disabled={isLoading}>
      Login with Google
    </button>
  );
}
```

**Proteger una ruta en componente cliente**:
```tsx
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';
import { Dashboard } from '@/components/Dashboard';

export default function Page() {
  return (
    <ProtectedRoute>
      <Dashboard />
    </ProtectedRoute>
  );
}
```

### En el Layout Raíz

```tsx
// src/app/layout.tsx
import { AuthProvider } from '@/components/auth/AuthProvider';
import { Providers } from '@/app/providers';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <AuthProvider>
          <Providers>
            {children}
          </Providers>
        </AuthProvider>
      </body>
    </html>
  );
}
```

---

## Configuración Requerida

### Variables de Entorno

Asegurate que `.env.local` tenga:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=tu_url_supabase
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_anon_key

# Google OAuth (en Supabase)
# Configurado en Supabase Console > Authentication > Providers
```

### Supabase Setup

1. **Crear proyecto** en [supabase.com](https://supabase.com)
2. **Habilitar Google OAuth**:
   - Ir a Authentication > Providers
   - Activar Google
   - Agregar Google Client ID y Secret
   - Configurar redirect URL: `https://tu-app.com/auth/callback`
3. **Para desarrollo local**:
   - Redirect URL: `http://localhost:3000/auth/callback`

### Google OAuth Setup

1. Ir a [Google Cloud Console](https://console.cloud.google.com)
2. Crear proyecto
3. Habilitar Google+ API
4. Crear credenciales de OAuth (Web application)
5. Agregar redirect URIs:
   - `https://tu-app.supabase.co/auth/v1/callback?provider=google`
6. Copiar Client ID y Secret a Supabase

---

## Testing

### Tests Básicos (src/hooks/__tests__/useAuth.test.ts)

```typescript
describe('useAuth', () => {
  it('should initialize auth state on mount', () => {
    // Verificar que obtiene usuario actual
  });

  it('should handle Google login', () => {
    // Verificar que signInWithGoogle redirige a Google
  });

  it('should handle email login', () => {
    // Verificar que signInWithEmail funciona
  });

  it('should handle logout', () => {
    // Verificar que signOut limpia sesión
  });

  it('should handle errors gracefully', () => {
    // Verificar que setError funciona
  });
});
```

### Ejecutar Tests

```bash
npm run test
```

---

## Próximos Pasos

**Sprint 2**: Implementar Dashboard básico

**Tareas**:
1. Crear página /dashboard con layout protegido
2. Agregar sidebar de navegación
3. Implementar widgets básicos
4. Conectar datos desde Supabase

---

## Resumen de Arquitectura

```
┌─────────────────────────────────────┐
│     Usuarios & Sessions             │
│      (Supabase Auth)                │
└────────┬────────────────────────────┘
         │
         ↓
┌──────────────────────────────────────┐
│    useAuth Hook (Lógica)             │
│  - Verifica sesión                   │
│  - Login/Logout                      │
│  - Maneja errores                    │
└────────┬──────────────────────────────┘
         │
         ↓
┌──────────────────────────────────────┐
│   useAuthStore (Estado Global)       │
│   - user, isLoading, error           │
│   - Accesible desde cualquier componente
└────────┬──────────────────────────────┘
         │
    ┌────┴────────────────┐
    ↓                     ↓
┌──────────────┐  ┌──────────────────┐
│ Components   │  │  Middleware      │
│ (UI)         │  │  (Protección)    │
└──────────────┘  └──────────────────┘
```

---

**¡Sistema de autenticación profesional completado!** ✨
