/**
 * @file dashboardService.ts
 * @description Coordinador principal que integra todos los servicios de datos
 * Obtiene datos de todos los módulos y los prepara para el Dashboard
 */

import { getTasksSummary } from './tasksDataService';
import { getHabitsSummary } from './habitsDataService';
import { getCalendarSummary } from './calendarDataService';
import { getFinancesSummary } from './financeDataService';
import { getCRMSummary } from './crmDataService';
import { getUniversitySummary } from './universityDataService';
import { getKnowledgeHubSummary } from './knowledgeHubDataService';
import {
  calculateAllMetrics,
  calculateDailyCompletionPercentage,
} from './metricsCalculator';
import {
  DashboardData,
  DashboardMetrics,
  LoadOptions,
} from '@/types/dashboard/dashboard.types';

/**
 * Carga todos los datos del Dashboard de forma paralela
 *
 * @param userId - ID del usuario
 * @param options - Opciones de carga
 * @returns Datos completos del Dashboard
 */
export async function loadDashboardData(
  userId: string,
  options: LoadOptions = {}
): Promise<DashboardData> {
  try {
    const { parallel = true } = options;

    // Cargar todos los datos
    if (parallel) {
      // Carga paralela (más rápido) - usar allSettled para no fallar si una tabla no existe
      const results = await Promise.allSettled([
        getTasksSummary(userId),
        getHabitsSummary(userId),
        getCalendarSummary(userId),
        getFinancesSummary(userId),
        getCRMSummary(userId),
        getUniversitySummary(userId),
        getKnowledgeHubSummary(userId),
      ]);

      // Extraer valores o usar defaults si fallan
      const tasks = results[0].status === 'fulfilled' ? results[0].value : getDefaultTasksSummary();
      const habits = results[1].status === 'fulfilled' ? results[1].value : getDefaultHabitsSummary();
      const calendar = results[2].status === 'fulfilled' ? results[2].value : getDefaultCalendarSummary();
      const finance = results[3].status === 'fulfilled' ? results[3].value : getDefaultFinanceSummary();
      const crm = results[4].status === 'fulfilled' ? results[4].value : getDefaultCRMSummary();
      const university = results[5].status === 'fulfilled' ? results[5].value : getDefaultUniversitySummary();
      const knowledgeHub = results[6].status === 'fulfilled' ? results[6].value : getDefaultKnowledgeHubSummary();

      // Nota: Activities se cargaría aquí en producción
      const activities = {
        activities: [],
        totalToday: 0,
      };

      return {
        tasks,
        habits,
        calendar,
        finance,
        crm,
        university,
        knowledgeHub,
        activities,
      };
    } else {
      // Carga secuencial (para debugging)
      const tasks = await getTasksSummary(userId);
      const habits = await getHabitsSummary(userId);
      const calendar = await getCalendarSummary(userId);
      const finance = await getFinancesSummary(userId);
      const crm = await getCRMSummary(userId);
      const university = await getUniversitySummary(userId);
      const knowledgeHub = await getKnowledgeHubSummary(userId);

      const activities = {
        activities: [],
        totalToday: 0,
      };

      return {
        tasks,
        habits,
        calendar,
        finance,
        crm,
        university,
        knowledgeHub,
        activities,
      };
    }
  } catch (error) {
    return getDefaultDashboardData();
  }
}

/**
 * Calcula todas las métricas basadas en los datos del Dashboard
 *
 * @param data - Datos del Dashboard
 * @returns Métricas calculadas
 */
export function calculateDashboardMetrics(data: DashboardData): DashboardMetrics {
  try {
    return calculateAllMetrics(data);
  } catch (error) {
    return {
      lifeScore: 0,
      xpTotal: 0,
      dailyStreak: 0,
    };
  }
}

/**
 * Obtiene el porcentaje de cumplimiento diario
 *
 * @param data - Datos del Dashboard
 * @returns Porcentaje (0-100)
 */
export function getDailyCompletionPercentage(data: DashboardData): number {
  return calculateDailyCompletionPercentage(data);
}

/**
 * Retorna datos vacíos para cada módulo si fallan las queries
 */
function getDefaultTasksSummary() {
  return { total: 0, pending: 0, inProgress: 0, completed: 0, overdue: 0, highPriority: 0, dueToday: 0, completionPercentage: 0 };
}

function getDefaultHabitsSummary() {
  return { todayHabits: 0, completed: 0, pending: 0, currentStreak: 0, weeklyCompletion: 0, xpEarned: 0, lifeScoreContribution: 0 };
}

function getDefaultCalendarSummary() {
  return { nextEvent: null, eventsToday: [], hoursOccupied: 0, timeFree: 24, upcomingMeeting: null, upcomingPayment: null, upcomingClass: null, upcomingHabit: null };
}

function getDefaultFinanceSummary() {
  return { netWorth: 0, availableMoney: 0, monthlyBalance: 0, totalIncome: 0, totalExpenses: 0, savingsAmount: 0, savingsGoal: 0, savingsPercentage: 0, investments: 0, debts: 0, monthToDateBalance: 0 };
}

function getDefaultCRMSummary() {
  return { activeClients: 0, pendingFollowUps: 0, scheduledMeetings: 0, newClients: 0, monthlyRevenue: 0 };
}

function getDefaultUniversitySummary() {
  return { activeCourses: 0, nextClass: null, nextExam: null, nextWorkshop: null, pendingForums: 0, overallGPA: 0 };
}

function getDefaultKnowledgeHubSummary() {
  return { recentNotes: [], recentDocuments: [], recentNotes2: [], totalNotes: 0, totalDocuments: 0 };
}

/**
 * Retorna datos del Dashboard vacíos
 */
function getDefaultDashboardData(): DashboardData {
  return {
    tasks: {
      total: 0,
      pending: 0,
      inProgress: 0,
      completed: 0,
      overdue: 0,
      highPriority: 0,
      dueToday: 0,
      completionPercentage: 0,
    },
    habits: {
      todayHabits: 0,
      completed: 0,
      pending: 0,
      currentStreak: 0,
      weeklyCompletion: 0,
      xpEarned: 0,
      lifeScoreContribution: 0,
    },
    calendar: {
      nextEvent: null,
      eventsToday: [],
      hoursOccupied: 0,
      timeFree: 24,
      upcomingMeeting: null,
      upcomingPayment: null,
      upcomingClass: null,
      upcomingHabit: null,
    },
    finance: {
      netWorth: 0,
      availableMoney: 0,
      monthlyBalance: 0,
      totalIncome: 0,
      totalExpenses: 0,
      savingsAmount: 0,
      savingsGoal: 0,
      savingsPercentage: 0,
      investments: 0,
      debts: 0,
      monthToDateBalance: 0,
    },
    crm: {
      activeClients: 0,
      pendingFollowUps: 0,
      scheduledMeetings: 0,
      newClients: 0,
      monthlyRevenue: 0,
    },
    university: {
      activeCourses: 0,
      nextClass: null,
      nextExam: null,
      nextWorkshop: null,
      pendingForums: 0,
      overallGPA: 0,
    },
    knowledgeHub: {
      recentNotes: [],
      recentDocuments: [],
      recentNotes2: [],
      totalNotes: 0,
      totalDocuments: 0,
    },
    activities: {
      activities: [],
      totalToday: 0,
    },
  };
}

/**
 * Verifica si los datos necesitan actualización
 *
 * @param lastUpdated - Timestamp de última actualización
 * @param cacheDuration - Duración del cache en segundos
 * @returns true si debe actualizarse
 */
export function shouldUpdateData(
  lastUpdated: Date | null,
  cacheDuration: number = 300 // 5 minutos por defecto
): boolean {
  if (!lastUpdated) return true;

  const now = new Date();
  const secondsElapsed = (now.getTime() - lastUpdated.getTime()) / 1000;

  return secondsElapsed >= cacheDuration;
}
