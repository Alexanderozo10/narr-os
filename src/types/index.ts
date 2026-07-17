/**
 * @file index.ts
 * @description Exporta todos los tipos de la aplicación
 */

// Domain types
export * from './task';

// Database types
export * from './database';
export * from './finance';
export * from './habit';
export * from './calendar';

// Form types
export interface FormState {
  isLoading: boolean;
  error: string | null;
  success: boolean;
}

export interface PaginationParams {
  page: number;
  limit: number;
  offset: number;
}

export interface ApiResponse<T> {
  data: T | null;
  error: string | null;
  success: boolean;
}

export interface ListResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
}

// Component props types
export interface BaseComponentProps {
  className?: string;
  children?: React.ReactNode;
}

export interface LoadingState {
  isLoading: boolean;
  error: Error | null;
  data: any | null;
}

// Filter types
export interface TaskFilter {
  status?: string[];
  priority?: string[];
  category?: string[];
  dateRange?: {
    from: string;
    to: string;
  };
  search?: string;
}

export interface FinanceFilter {
  accountId?: string[];
  categoryId?: string[];
  type?: ('income' | 'expense' | 'transfer')[];
  dateRange?: {
    from: string;
    to: string;
  };
  minAmount?: number;
  maxAmount?: number;
}

// Sort types
export type SortOrder = 'asc' | 'desc';

export interface SortConfig {
  key: string;
  order: SortOrder;
}
