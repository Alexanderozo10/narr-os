/**
 * @file index.ts
 * @description Central exporter for all habit components
 *
 * SPRINT 6: Intelligent Habits System
 * Exports all components for the advanced habits tracking system
 */

// Core Components
export { HabitCard, type HabitCardProps } from './HabitCard';
export { HabitCreateModal, type HabitCreateModalProps } from './HabitCreateModal';
export { HabitHistory, type HabitHistoryProps } from './HabitHistory';

// Advanced Components (SPRINT 6)
export { HabitProgress, type HabitProgressProps } from './HabitProgress';
export { ContributionGraph, type ContributionGraphProps } from './ContributionGraph';
export { AIRecommendations, type AIRecommendationsProps } from './AIRecommendations';
export { HabitStats, type HabitStatsProps } from './HabitStats';

// Integration Components (PASO 2)
export { HabitObjectiveLink } from './HabitObjectiveLink';
export { HabitTaskLink } from './HabitTaskLink';
export { HabitSavingsProgress } from './HabitSavingsProgress';
export { TaskAutomationModal } from './TaskAutomationModal';
export { SavingsConfigModal } from './SavingsConfigModal';
export { CalendarHabitView } from './CalendarHabitView';
