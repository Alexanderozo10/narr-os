/**
 * @file taskStore.ts
 * @description Zustand store for task state management
 * Handles global task state, filters, views, and caching
 */

import { create } from 'zustand';
import { Task, TaskFilter, TaskSort, TaskViewType, TaskViewConfig } from '@/types/task';
import { DEFAULT_TASK_VALUES } from '@/constants/tasks';

// ============================================================================
// STATE INTERFACES
// ============================================================================

interface TaskStoreState {
  // Tasks data
  tasks: Task[];
  selectedTask: Task | null;
  isLoading: boolean;
  error: string | null;

  // Pagination
  currentPage: number;
  pageSize: number;
  totalTasks: number;

  // View configuration
  currentView: TaskViewType;
  viewConfig: TaskViewConfig;

  // Filters
  activeFilters: TaskFilter;
  savedFilters: any[];

  // Sort
  sortConfig: TaskSort;

  // Search
  searchQuery: string;

  // Batch operations
  selectedTaskIds: Set<string>;
  isBatchMode: boolean;
}

interface TaskStoreActions {
  // Task operations
  setTasks: (tasks: Task[]) => void;
  addTask: (task: Task) => void;
  updateTask: (taskId: string, updates: Partial<Task>) => void;
  removeTask: (taskId: string) => void;
  selectTask: (task: Task | null) => void;

  // Loading and error
  setLoading: (isLoading: boolean) => void;
  setError: (error: string | null) => void;

  // Pagination
  setCurrentPage: (page: number) => void;
  setPageSize: (size: number) => void;
  setTotalTasks: (total: number) => void;

  // View operations
  setCurrentView: (view: TaskViewType) => void;
  setViewConfig: (config: TaskViewConfig) => void;

  // Filter operations
  setActiveFilters: (filters: TaskFilter) => void;
  addFilter: (key: keyof TaskFilter, value: any) => void;
  removeFilter: (key: keyof TaskFilter) => void;
  clearFilters: () => void;
  addSavedFilter: (filter: any) => void;
  removeSavedFilter: (filterId: string) => void;

  // Sort operations
  setSortConfig: (sort: TaskSort) => void;

  // Search
  setSearchQuery: (query: string) => void;

  // Batch operations
  toggleTaskSelection: (taskId: string) => void;
  selectAllTasks: () => void;
  clearSelection: () => void;
  setBatchMode: (isBatchMode: boolean) => void;

  // Utility methods
  getTaskById: (taskId: string) => Task | undefined;
  getFilteredTasks: () => Task[];
  getSelectedCount: () => number;
  reset: () => void;
}

// ============================================================================
// INITIAL STATE
// ============================================================================

const initialState: TaskStoreState = {
  tasks: [],
  selectedTask: null,
  isLoading: false,
  error: null,
  currentPage: 1,
  pageSize: 50,
  totalTasks: 0,
  currentView: 'list',
  viewConfig: {
    type: 'list',
    filter: {},
    sort: { by: 'due_date', order: 'asc' },
    itemsPerPage: 50,
    currentPage: 1,
  },
  activeFilters: {},
  savedFilters: [],
  sortConfig: { by: 'due_date', order: 'asc' },
  searchQuery: '',
  selectedTaskIds: new Set(),
  isBatchMode: false,
};

// ============================================================================
// ZUSTAND STORE
// ============================================================================

export const useTaskStore = create<TaskStoreState & TaskStoreActions>((set, get) => ({
  ...initialState,

  // ========================================================================
  // Task Operations
  // ========================================================================

  setTasks: (tasks: Task[]) => {
    set({ tasks });
  },

  addTask: (task: Task) => {
    set((state) => ({
      tasks: [task, ...state.tasks],
      totalTasks: state.totalTasks + 1,
    }));
  },

  updateTask: (taskId: string, updates: Partial<Task>) => {
    set((state) => ({
      tasks: state.tasks.map((task) =>
        task.id === taskId ? { ...task, ...updates } : task
      ),
      selectedTask: state.selectedTask?.id === taskId
        ? { ...state.selectedTask, ...updates }
        : state.selectedTask,
    }));
  },

  removeTask: (taskId: string) => {
    set((state) => ({
      tasks: state.tasks.filter((task) => task.id !== taskId),
      selectedTask: state.selectedTask?.id === taskId ? null : state.selectedTask,
      totalTasks: state.totalTasks - 1,
    }));
  },

  selectTask: (task: Task | null) => {
    set({ selectedTask: task });
  },

  // ========================================================================
  // Loading and Error
  // ========================================================================

  setLoading: (isLoading: boolean) => {
    set({ isLoading });
  },

  setError: (error: string | null) => {
    set({ error });
  },

  // ========================================================================
  // Pagination
  // ========================================================================

  setCurrentPage: (page: number) => {
    set((state) => ({
      currentPage: page,
      viewConfig: { ...state.viewConfig, currentPage: page },
    }));
  },

  setPageSize: (size: number) => {
    set((state) => ({
      pageSize: size,
      viewConfig: { ...state.viewConfig, itemsPerPage: size },
    }));
  },

  setTotalTasks: (total: number) => {
    set({ totalTasks: total });
  },

  // ========================================================================
  // View Operations
  // ========================================================================

  setCurrentView: (view: TaskViewType) => {
    set((state) => ({
      currentView: view,
      viewConfig: { ...state.viewConfig, type: view },
    }));
  },

  setViewConfig: (config: TaskViewConfig) => {
    set({
      viewConfig: config,
      currentView: config.type,
      currentPage: config.currentPage,
      pageSize: config.itemsPerPage,
    });
  },

  // ========================================================================
  // Filter Operations
  // ========================================================================

  setActiveFilters: (filters: TaskFilter) => {
    set((state) => ({
      activeFilters: filters,
      viewConfig: { ...state.viewConfig, filter: filters },
      currentPage: 1, // Reset to first page when filters change
    }));
  },

  addFilter: (key: keyof TaskFilter, value: any) => {
    set((state) => {
      const updatedFilters = { ...state.activeFilters };

      if (Array.isArray(value)) {
        updatedFilters[key] = value;
      } else {
        updatedFilters[key] = value;
      }

      return {
        activeFilters: updatedFilters,
        viewConfig: { ...state.viewConfig, filter: updatedFilters },
        currentPage: 1,
      };
    });
  },

  removeFilter: (key: keyof TaskFilter) => {
    set((state) => {
      const updatedFilters = { ...state.activeFilters };
      delete updatedFilters[key];

      return {
        activeFilters: updatedFilters,
        viewConfig: { ...state.viewConfig, filter: updatedFilters },
        currentPage: 1,
      };
    });
  },

  clearFilters: () => {
    set((state) => ({
      activeFilters: {},
      viewConfig: { ...state.viewConfig, filter: {} },
      currentPage: 1,
      searchQuery: '',
    }));
  },

  addSavedFilter: (filter: any) => {
    set((state) => ({
      savedFilters: [...state.savedFilters, filter],
    }));
  },

  removeSavedFilter: (filterId: string) => {
    set((state) => ({
      savedFilters: state.savedFilters.filter((f) => f.id !== filterId),
    }));
  },

  // ========================================================================
  // Sort Operations
  // ========================================================================

  setSortConfig: (sort: TaskSort) => {
    set((state) => ({
      sortConfig: sort,
      viewConfig: { ...state.viewConfig, sort },
    }));
  },

  // ========================================================================
  // Search
  // ========================================================================

  setSearchQuery: (query: string) => {
    set((state) => ({
      searchQuery: query,
      activeFilters: { ...state.activeFilters, search: query },
      currentPage: 1,
    }));
  },

  // ========================================================================
  // Batch Operations
  // ========================================================================

  toggleTaskSelection: (taskId: string) => {
    set((state) => {
      const newSelectedIds = new Set(state.selectedTaskIds);
      if (newSelectedIds.has(taskId)) {
        newSelectedIds.delete(taskId);
      } else {
        newSelectedIds.add(taskId);
      }
      return {
        selectedTaskIds: newSelectedIds,
        isBatchMode: newSelectedIds.size > 0,
      };
    });
  },

  selectAllTasks: () => {
    set((state) => ({
      selectedTaskIds: new Set(state.tasks.map((t) => t.id)),
      isBatchMode: state.tasks.length > 0,
    }));
  },

  clearSelection: () => {
    set({
      selectedTaskIds: new Set(),
      isBatchMode: false,
    });
  },

  setBatchMode: (isBatchMode: boolean) => {
    set({
      isBatchMode,
      selectedTaskIds: isBatchMode ? new Set() : new Set(),
    });
  },

  // ========================================================================
  // Utility Methods
  // ========================================================================

  getTaskById: (taskId: string) => {
    const state = get();
    return state.tasks.find((task) => task.id === taskId);
  },

  getFilteredTasks: () => {
    const state = get();
    let filtered = [...state.tasks];

    // Apply search filter
    if (state.searchQuery) {
      const query = state.searchQuery.toLowerCase();
      filtered = filtered.filter((task) =>
        task.title.toLowerCase().includes(query) ||
        task.description?.toLowerCase().includes(query)
      );
    }

    // Apply other filters (simplified - in real app would be more comprehensive)
    if (state.activeFilters.status && state.activeFilters.status.length > 0) {
      filtered = filtered.filter((task) => state.activeFilters.status!.includes(task.status));
    }

    if (state.activeFilters.priority && state.activeFilters.priority.length > 0) {
      filtered = filtered.filter((task) => state.activeFilters.priority!.includes(task.priority));
    }

    if (state.activeFilters.category && state.activeFilters.category.length > 0) {
      filtered = filtered.filter((task) => state.activeFilters.category!.includes(task.category));
    }

    if (state.activeFilters.isFavorite !== undefined) {
      filtered = filtered.filter((task) => task.isFavorite === state.activeFilters.isFavorite);
    }

    // Apply sorting
    const sortConfig = state.sortConfig;
    filtered.sort((a, b) => {
      let aValue: any = a[sortConfig.by as keyof Task];
      let bValue: any = b[sortConfig.by as keyof Task];

      if (aValue < bValue) return sortConfig.order === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortConfig.order === 'asc' ? 1 : -1;
      return 0;
    });

    return filtered;
  },

  getSelectedCount: () => {
    const state = get();
    return state.selectedTaskIds.size;
  },

  reset: () => {
    set(initialState);
  },
}));

// ============================================================================
// SELECTORS
// ============================================================================

export const useTasksSelector = (state: TaskStoreState & TaskStoreActions) => state.tasks;
export const useSelectedTaskSelector = (state: TaskStoreState & TaskStoreActions) => state.selectedTask;
export const useLoadingSelector = (state: TaskStoreState & TaskStoreActions) => state.isLoading;
export const useErrorSelector = (state: TaskStoreState & TaskStoreActions) => state.error;
export const useCurrentViewSelector = (state: TaskStoreState & TaskStoreActions) => state.currentView;
export const useActiveFiltersSelector = (state: TaskStoreState & TaskStoreActions) => state.activeFilters;
export const useSearchQuerySelector = (state: TaskStoreState & TaskStoreActions) => state.searchQuery;
export const useBatchModeSelector = (state: TaskStoreState & TaskStoreActions) => state.isBatchMode;
