/**
 * @file useSidebar.ts
 * @description Hook para manejar el estado del sidebar (colapsado/expandido).
 */

'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface SidebarState {
  isCollapsed: boolean;
  toggleCollapse: () => void;
  setCollapsed: (collapsed: boolean) => void;
}

/**
 * Store de Zustand para el estado del sidebar
 * Persiste en localStorage
 */
export const useSidebarStore = create<SidebarState>()(
  persist(
    (set) => ({
      isCollapsed: false,
      toggleCollapse: () => set((state) => ({ isCollapsed: !state.isCollapsed })),
      setCollapsed: (collapsed) => set({ isCollapsed: collapsed }),
    }),
    {
      name: 'sidebar-storage',
    }
  )
);

/**
 * Hook useS idebar - Use en componentes para acceder al estado del sidebar
 */
export const useSidebar = () => {
  return useSidebarStore();
};
