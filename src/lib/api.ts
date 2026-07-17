/**
 * @file api.ts
 * @description Cliente HTTP reutilizable para llamar endpoints
 */

import type { Task, FinancialAccount, FinancialTransaction, Habit, CRMCompany, CRMContact, UniversitySubject } from '@/types';

const API_BASE = '/api';

async function apiRequest<T>(
  endpoint: string,
  options?: RequestInit
): Promise<{ data: T | null; error: string | null; success: boolean }> {
  try {
    const url = `${API_BASE}${endpoint}`;
    const response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
      ...options,
    });

    const json = await response.json();

    if (!response.ok) {
      return {
        data: null,
        error: json.error || 'Error en la solicitud',
        success: false,
      };
    }

    return {
      data: json.data,
      error: null,
      success: true,
    };
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : 'Error desconocido';
    return {
      data: null,
      error: errorMessage,
      success: false,
    };
  }
}

// TAREAS
export const tasksApi = {
  async list() { const { data, error } = await apiRequest<Task[]>('/tasks'); return { data, error }; },
  async get(id: string) { const { data, error } = await apiRequest<Task>(`/tasks/${id}`); return { data, error }; },
  async create(task: any) { const { data, error } = await apiRequest<Task>('/tasks', { method: 'POST', body: JSON.stringify(task) }); return { data, error }; },
  async update(id: string, updates: any) { const { data, error } = await apiRequest<Task>(`/tasks/${id}`, { method: 'PUT', body: JSON.stringify(updates) }); return { data, error }; },
  async delete(id: string) { try { const r = await fetch(`${API_BASE}/tasks/${id}`, { method: 'DELETE', headers: { 'Content-Type': 'application/json' } }); return { success: r.ok, error: r.ok ? null : 'Error' }; } catch (e) { return { success: false, error: 'Error' }; } },
};

// FINANZAS - Accounts
export const financesAccountsApi = {
  async list() { const { data, error } = await apiRequest<FinancialAccount[]>('/finances/accounts'); return { data, error }; },
  async get(id: string) { const { data, error } = await apiRequest<FinancialAccount>(`/finances/accounts/${id}`); return { data, error }; },
  async create(account: any) { const { data, error } = await apiRequest<FinancialAccount>('/finances/accounts', { method: 'POST', body: JSON.stringify(account) }); return { data, error }; },
  async update(id: string, updates: any) { const { data, error } = await apiRequest<FinancialAccount>(`/finances/accounts/${id}`, { method: 'PUT', body: JSON.stringify(updates) }); return { data, error }; },
  async delete(id: string) { try { const r = await fetch(`${API_BASE}/finances/accounts/${id}`, { method: 'DELETE', headers: { 'Content-Type': 'application/json' } }); return { success: r.ok, error: r.ok ? null : 'Error' }; } catch (e) { return { success: false, error: 'Error' }; } },
};

// FINANZAS - Transactions
export const financesTransactionsApi = {
  async list() { const { data, error } = await apiRequest<FinancialTransaction[]>('/finances/transactions'); return { data, error }; },
  async create(tx: any) { const { data, error } = await apiRequest<FinancialTransaction>('/finances/transactions', { method: 'POST', body: JSON.stringify(tx) }); return { data, error }; },
};

// HÁBITOS
export const habitsApi = {
  async list() { const { data, error } = await apiRequest<Habit[]>('/habits'); return { data, error }; },
  async get(id: string) { const { data, error } = await apiRequest<Habit>(`/habits/${id}`); return { data, error }; },
  async create(habit: any) { const { data, error } = await apiRequest<Habit>('/habits', { method: 'POST', body: JSON.stringify(habit) }); return { data, error }; },
  async update(id: string, updates: any) { const { data, error } = await apiRequest<Habit>(`/habits/${id}`, { method: 'PUT', body: JSON.stringify(updates) }); return { data, error }; },
  async delete(id: string) { try { const r = await fetch(`${API_BASE}/habits/${id}`, { method: 'DELETE', headers: { 'Content-Type': 'application/json' } }); return { success: r.ok, error: r.ok ? null : 'Error' }; } catch (e) { return { success: false, error: 'Error' }; } },
};

// CRM - Companies
export const crmCompaniesApi = {
  async list() { const { data, error } = await apiRequest<CRMCompany[]>('/crm/companies'); return { data, error }; },
  async get(id: string) { const { data, error } = await apiRequest<CRMCompany>(`/crm/companies/${id}`); return { data, error }; },
  async create(company: any) { const { data, error } = await apiRequest<CRMCompany>('/crm/companies', { method: 'POST', body: JSON.stringify(company) }); return { data, error }; },
  async update(id: string, updates: any) { const { data, error } = await apiRequest<CRMCompany>(`/crm/companies/${id}`, { method: 'PUT', body: JSON.stringify(updates) }); return { data, error }; },
  async delete(id: string) { try { const r = await fetch(`${API_BASE}/crm/companies/${id}`, { method: 'DELETE', headers: { 'Content-Type': 'application/json' } }); return { success: r.ok, error: r.ok ? null : 'Error' }; } catch (e) { return { success: false, error: 'Error' }; } },
};

// CRM - Contacts
export const crmContactsApi = {
  async list() { const { data, error } = await apiRequest<CRMContact[]>('/crm/contacts'); return { data, error }; },
  async get(id: string) { const { data, error } = await apiRequest<CRMContact>(`/crm/contacts/${id}`); return { data, error }; },
  async create(contact: any) { const { data, error } = await apiRequest<CRMContact>('/crm/contacts', { method: 'POST', body: JSON.stringify(contact) }); return { data, error }; },
  async update(id: string, updates: any) { const { data, error } = await apiRequest<CRMContact>(`/crm/contacts/${id}`, { method: 'PUT', body: JSON.stringify(updates) }); return { data, error }; },
  async delete(id: string) { try { const r = await fetch(`${API_BASE}/crm/contacts/${id}`, { method: 'DELETE', headers: { 'Content-Type': 'application/json' } }); return { success: r.ok, error: r.ok ? null : 'Error' }; } catch (e) { return { success: false, error: 'Error' }; } },
};

// UNIVERSIDAD - Subjects
export const universitySubjectsApi = {
  async list() { const { data, error } = await apiRequest<UniversitySubject[]>('/university/subjects'); return { data, error }; },
  async get(id: string) { const { data, error } = await apiRequest<UniversitySubject>(`/university/subjects/${id}`); return { data, error }; },
  async create(subject: any) { const { data, error } = await apiRequest<UniversitySubject>('/university/subjects', { method: 'POST', body: JSON.stringify(subject) }); return { data, error }; },
  async update(id: string, updates: any) { const { data, error } = await apiRequest<UniversitySubject>(`/university/subjects/${id}`, { method: 'PUT', body: JSON.stringify(updates) }); return { data, error }; },
  async delete(id: string) { try { const r = await fetch(`${API_BASE}/university/subjects/${id}`, { method: 'DELETE', headers: { 'Content-Type': 'application/json' } }); return { success: r.ok, error: r.ok ? null : 'Error' }; } catch (e) { return { success: false, error: 'Error' }; } },
};

// Batch requests
export async function batchRequests<T>(
  requests: Promise<{ data: T | null; error: string | null }>[]
): Promise<(T | null)[]> {
  const results = await Promise.all(requests);
  return results.map((r) => r.data);
}
