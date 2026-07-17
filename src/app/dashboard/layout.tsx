'use client';

import { RootProtector } from '@/components/auth/RootProtector';
import { Sidebar } from '@/components/Sidebar';
import { Navbar } from '@/components/layout/Navbar';
import LoginPage from '@/app/auth/login/page';

/**
 * Dashboard Layout
 * Protege todas las rutas del dashboard requiriendo autenticación
 * Incluye el Sidebar para navegación entre módulos
 */
export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <RootProtector loginComponent={<LoginPage />}>
      {/* Navbar */}
      <Navbar />

      <div className="flex pt-16">
        {/* Sidebar Navigation */}
        <Sidebar />

        {/* Main Content */}
        <div className="flex-1 ml-64">
          {children}
        </div>
      </div>
    </RootProtector>
  );
}
