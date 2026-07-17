/**
 * @file index.ts
 * @description Exportador central de componentes financieros
 */

// Metric Cards
export { FinanceCard, type FinanceCardProps } from './FinanceCard';
export { MovementCard, type MovementCardProps } from './MovementCard';
export { AccountCard, type AccountCardProps } from './AccountCard';

// Charts
export { NetWorthChart } from './NetWorthChart';
export { IncomeVsExpensesChart } from './IncomeVsExpensesChart';
export { ExpenseByCategoryChart } from './ExpenseByCategoryChart';
export { AccountDistributionChart } from './AccountDistributionChart';
export { BudgetProgressChart } from './BudgetProgressChart';

// Navigation & Layout
export { FinanceNav } from './FinanceNav';

// Modals
export { NewMovementModal } from './NewMovementModal';
export { NewGoalModal } from './NewGoalModal';

// Recommendations
export { RecommendationCard, type RecommendationCardProps } from './RecommendationCard';

// Goal Management
export { GoalActions } from './GoalActions';

// Utility Components
export { MovementRow } from './MovementRow';
export { DateRangeSelector } from './DateRangeSelector';

// Forms
export { IncomeForm } from './forms/IncomeForm';
export { ExpenseForm } from './forms/ExpenseForm';
export { TransferForm } from './forms/TransferForm';
export { InvestmentForm } from './forms/InvestmentForm';
export { SavingsForm } from './forms/SavingsForm';
export { DebtPaymentForm } from './forms/DebtPaymentForm';

// UX Components (Phase 7 - Polish)
export { EmptyStateCard } from './EmptyStateCard';
export { LoadingState } from './LoadingState';
export { SkeletonCard } from './SkeletonCard';
export { StatCard } from './StatCard';
export { AlertBanner, type AlertType } from './AlertBanner';
export { ClientOnly } from './ClientOnly';
