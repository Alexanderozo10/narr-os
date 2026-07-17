/**
 * @file layout.tsx
 * @description Root layout para NARR OS. Define la estructura HTML global, metadata, providers y estilos compartidos.
 * Este archivo es la puerta de entrada para toda la aplicación.
 */

import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';

import '@/styles/globals.css';
import { Providers } from '@/app/providers';

// Configurar fuente Inter
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

// Viewport configuration
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  colorScheme: 'light dark',
};

// Metadata de la aplicación
export const metadata: Metadata = {
  title: 'NARR OS - Personal Operating System',
  description: 'Unify your life with NARR OS - Dashboard, Tasks, Finance, CRM, and more in one place.',
  keywords: [
    'productivity',
    'task management',
    'personal operating system',
    'dashboard',
    'crm',
    'finance',
  ],
  authors: [{ name: 'Alexander' }],
  creator: 'Alexander',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
    title: 'NARR OS',
    description: 'Personal Operating System',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NARR OS',
    description: 'Personal Operating System',
  },
};

/**
 * RootLayout
 * @description Layout principal que envuelve toda la aplicación
 * @param children - Elementos renderizados como hijos
 */
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#0ea5e9" />
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body className={`${inter.variable} font-sans antialiased`}>
        <Providers>
          <main className="flex min-h-screen flex-col">{children}</main>
        </Providers>
      </body>
    </html>
  );
}
