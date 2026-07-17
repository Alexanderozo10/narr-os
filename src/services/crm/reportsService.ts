/**
 * @file reportsService.ts
 * @description Servicio para calcular métricas y reportes del CRM
 */

import type { Contact } from './contactsService';
import type { CRMFollowup } from '@/types/crm';

export interface StageMetrics {
  stage: string;
  count: number;
  percentage: number;
  avgTimeInDays?: number;
}

export interface ConversionMetrics {
  totalContacts: number;
  stages: StageMetrics[];
  conversionRate: number;
}

export interface TimelineMetrics {
  month: string;
  converted: number;
  lost: number;
  inProgress: number;
}

export const reportsService = {
  // Calcular métricas de conversión por etapa
  getConversionMetrics(contacts: Contact[]): ConversionMetrics {
    const activeContacts = contacts.filter(c => !c.deleted_at);
    const statusMap = new Map<string, number>();

    // Contar contactos por estado
    activeContacts.forEach(contact => {
      const status = contact.status || 'prospect';
      statusMap.set(status, (statusMap.get(status) || 0) + 1);
    });

    // Orden natural del pipeline
    const stageOrder = ['prospect', 'contacted', 'meeting', 'proposal', 'negotiation', 'won', 'lost'];

    const stages: StageMetrics[] = stageOrder.map(stage => ({
      stage,
      count: statusMap.get(stage) || 0,
      percentage: activeContacts.length > 0 ? ((statusMap.get(stage) || 0) / activeContacts.length) * 100 : 0,
    }));

    const wonContacts = statusMap.get('won') || 0;
    const conversionRate = activeContacts.length > 0 ? (wonContacts / activeContacts.length) * 100 : 0;

    return {
      totalContacts: activeContacts.length,
      stages,
      conversionRate,
    };
  },

  // Calcular tiempo promedio por etapa
  getTimeInStage(contacts: Contact[], stages: string[]): Record<string, number> {
    const timeByStage: Record<string, number[]> = {};

    stages.forEach(stage => {
      timeByStage[stage] = [];
    });

    // Esto sería más exacto con un historial completo de cambios
    // Por ahora, usamos la edad del contacto como aproximación
    contacts.forEach(contact => {
      if (!contact.deleted_at && contact.created_at) {
        const daysInSystem = Math.floor(
          (new Date().getTime() - new Date(contact.created_at).getTime()) / (1000 * 60 * 60 * 24)
        );

        const stage = contact.status || 'prospect';
        if (timeByStage[stage]) {
          timeByStage[stage].push(daysInSystem);
        }
      }
    });

    const avgTimeByStage: Record<string, number> = {};
    Object.entries(timeByStage).forEach(([stage, times]) => {
      avgTimeByStage[stage] = times.length > 0
        ? Math.round(times.reduce((a, b) => a + b, 0) / times.length)
        : 0;
    });

    return avgTimeByStage;
  },

  // Calcular tendencias mensuales
  getMonthlyTrends(contacts: Contact[]): TimelineMetrics[] {
    const today = new Date();
    const months: TimelineMetrics[] = [];

    // Últimos 6 meses
    for (let i = 5; i >= 0; i--) {
      const date = new Date(today.getFullYear(), today.getMonth() - i, 1);
      const monthName = date.toLocaleDateString('es-ES', { month: 'short', year: '2-digit' });

      const startOfMonth = new Date(date.getFullYear(), date.getMonth(), 1);
      const endOfMonth = new Date(date.getFullYear(), date.getMonth() + 1, 0);

      const contactsInMonth = contacts.filter(c => {
        const createdDate = new Date(c.created_at);
        return createdDate >= startOfMonth && createdDate <= endOfMonth;
      });

      months.push({
        month: monthName,
        converted: contactsInMonth.filter(c => c.status === 'won').length,
        lost: contactsInMonth.filter(c => c.status === 'lost').length,
        inProgress: contactsInMonth.filter(c => 
          !['won', 'lost'].includes(c.status)
        ).length,
      });
    }

    return months;
  },

  // Resumen ejecutivo
  getExecutiveSummary(contacts: Contact[], followups: CRMFollowup[]) {
    const activeContacts = contacts.filter(c => !c.deleted_at);
    const conversion = this.getConversionMetrics(contacts);
    const trends = this.getMonthlyTrends(contacts);

    const lastMonth = trends[trends.length - 1];
    const prevMonth = trends[trends.length - 2];

    return {
      totalContacts: activeContacts.length,
      wonThisMonth: lastMonth?.converted || 0,
      lostThisMonth: lastMonth?.lost || 0,
      conversionRate: conversion.conversionRate.toFixed(2),
      monthlyGrowth: prevMonth 
        ? (((lastMonth.converted - prevMonth.converted) / (prevMonth.converted || 1)) * 100).toFixed(2)
        : '0',
      pendingFollowups: followups.filter(f => !f.completed).length,
      averageDealSize: activeContacts.length > 0
        ? (activeContacts.length / 1).toFixed(2)
        : '0',
    };
  },
};
