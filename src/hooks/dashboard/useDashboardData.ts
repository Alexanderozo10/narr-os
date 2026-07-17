/**
 * @file useDashboardData.ts
 * @description Hook principal que obtiene todos los datos del Dashboard
 * Maneja carga, cache, actualizaciones automáticas y errores
 */

'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import {
  loadDashboardData,
  calculateDashboardMetrics,
  shouldUpdateData,
} from '@/services/dashboard/dashboardService';
import { DashboardData, DashboardMetrics, DashboardState } from '@/types/dashboard/dashboard.types';

// Configuración
const DEFAULT_REFRESH_INTERVAL = 10000; // 10 segundos
const DEFAULT_CACHE_DURATION = 300; // 5 minutos

export function useDashboardData(userId: string | undefined) {
  // Estado principal
  const [state, setState] = useState<DashboardState>({
    data: null,
    metrics: null,
    loading: true,
    error: null,
    lastUpdated: null,
    isRefreshing: false,
  });

  // Refs para controlar las actualizaciones
  const refreshIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const lastUpdateTimeRef = useRef<Date | null>(null);

  /**
   * Carga los datos del Dashboard
   */
  const loadData = useCallback(async () => {
    if (!userId) {
      setState((prev) => ({
        ...prev,
        loading: false,
        error: 'No user ID provided',
      }));
      return;
    }

    try {
      setState((prev) => ({ ...prev, isRefreshing: true }));

      const data = await loadDashboardData(userId);
      const metrics = calculateDashboardMetrics(data);

      lastUpdateTimeRef.current = new Date();

      setState((prev) => ({
        ...prev,
        data,
        metrics,
        loading: false,
        error: null,
        lastUpdated: lastUpdateTimeRef.current,
        isRefreshing: false,
      }));
    } catch (error) {
      setState((prev) => ({
        ...prev,
        loading: false,
        error: error instanceof Error ? error.message : 'Unknown error',
        isRefreshing: false,
      }));
    }
  }, [userId]);

  /**
   * Recarga los datos manualmente
   */
  const refetch = useCallback(async () => {
    await loadData();
  }, [loadData]);

  /**
   * Efecto principal: cargar datos y configurar polling automático
   */
  useEffect(() => {
    // Cargar datos iniciales
    loadData();

    // Configurar polling automático
    refreshIntervalRef.current = setInterval(() => {
      if (shouldUpdateData(lastUpdateTimeRef.current, DEFAULT_CACHE_DURATION)) {
        loadData();
      }
    }, DEFAULT_REFRESH_INTERVAL);

    // Cleanup
    return () => {
      if (refreshIntervalRef.current) {
        clearInterval(refreshIntervalRef.current);
      }
    };
  }, [userId, loadData]);

  return {
    // Estado
    data: state.data,
    metrics: state.metrics,
    loading: state.loading,
    error: state.error,
    lastUpdated: state.lastUpdated,
    isRefreshing: state.isRefreshing,

    // Métodos
    refetch,

    // Acceso directo a datos específicos
    tasks: state.data?.tasks || null,
    habits: state.data?.habits || null,
    calendar: state.data?.calendar || null,
    finance: state.data?.finance || null,
    crm: state.data?.crm || null,
    university: state.data?.university || null,
    knowledgeHub: state.data?.knowledgeHub || null,
    activities: state.data?.activities || null,
  };
}
