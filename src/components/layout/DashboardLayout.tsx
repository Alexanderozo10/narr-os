/**
 * @file DashboardLayout.tsx
 * @description Layout principal del dashboard que combina Sidebar, Navbar y contenido principal.
 */

'use client';

import { ReactNode } from 'react';
import { Sidebar } from './Sidebar';
import { Navbar } from './Navbar';
import { useSidebar } from '@/hooks/useSidebar';
import { motion } from 'framer-motion';

interface DashboardLayoutProps {
  children: ReactNode;
}

/**
 * DashboardLayout - Layout responsivo con navegación lateral y superior
 */
export function DashboardLayout({ children }: DashboardLayoutProps) {
  const { isCollapsed } = useSidebar();

  return (
    <div className="bg-gray-50 dark:bg-slate-900 min-h-screen">
      {/* Sidebar */}
      <Sidebar />

      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <motion.main
        animate={{ marginLeft: isCollapsed ? 80 : 280 }}
        transition={{ duration: 0.3 }}
        className="pt-20 pb-8 px-4 md:px-8"
      >
        {children}
      </motion.main>
    </div>
  );
}
