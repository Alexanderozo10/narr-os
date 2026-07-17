/**
 * @file finance.ts
 * @description Complete TypeScript types for Financial Management System
 */

// ============================================================================
// ENUMS
// ============================================================================

export enum AccountType {
  CASH = 'cash',
  CHECKING = 'checking',
  SAVINGS = 'savings',
  CREDIT_CARD = 'credit_card',
  DIGITAL_WALLET = 'digital_wallet',
  INVESTMENT = 'investment',
  CRYPTOCURRENCY = 'cryptocurrency',
  OTHER = 'other',
}

export enum MovementType {
  INCOME = 'income',
  EXPENSE = 'expense',
  TRANSFER = 'transfer',
  SAVINGS = 'savings',
  INVESTMENT = 'investment',
  DEBT_PAYMENT = 'debt_payment',
  RETURN = 'return',
  REFUND = 'refund',
}

export enum IncomeType {
  FIXED = 'fixed',
  VARIABLE = 'variable',
}

export enum ExpenseType {
  FIXED = 'fixed',
  VARIABLE = 'variable',
}

export enum IncomeCategory {
  SALARY = 'salary',
  FREELANCE = 'freelance',
  INVESTMENT_RETURNS = 'investment_returns',
  BONUS = 'bonus',
  GIFT = 'gift',
  OTHER_INCOME = 'other_income',
}

export enum ExpenseCategory {
  FOOD = 'food',
  TRANSPORTATION = 'transportation',
  UTILITIES = 'utilities',
  ENTERTAINMENT = 'entertainment',
  SHOPPING = 'shopping',
  HEALTH = 'health',
  EDUCATION = 'education',
  HOUSING = 'housing',
  INSURANCE = 'insurance',
  PERSONAL_CARE = 'personal_care',
  SUBSCRIPTIONS = 'subscriptions',
  TAXES = 'taxes',
  OTHER_EXPENSE = 'other_expense',
}

export enum InvestmentType {
  STOCKS = 'stocks',
  ETF = 'etf',
  MUTUAL_FUND = 'mutual_fund',
  CDT = 'cdt',
  CRYPTOCURRENCY = 'cryptocurrency',
  REAL_ESTATE = 'real_estate',
  BONDS = 'bonds',
  OTHER_INVESTMENT = 'other_investment',
}

export enum PaymentMethod {
  CASH = 'cash',
  DEBIT_CARD = 'debit_card',
  CREDIT_CARD = 'credit_card',
  TRANSFER = 'transfer',
  CHECK = 'check',
  DIGITAL_WALLET = 'digital_wallet',
  OTHER = 'other',
}

export enum DebtStatus {
  ACTIVE = 'active',
  PARTIALLY_PAID = 'partially_paid',
  PAID = 'paid',
  DEFAULT = 'default',
}

export enum SavingGoalStatus {
  ACTIVE = 'active',
  ACHIEVED = 'achieved',
  CANCELLED = 'cancelled',
}

export enum Frequency {
  DAILY = 'daily',
  WEEKLY = 'weekly',
  BIWEEKLY = 'biweekly',
  MONTHLY = 'monthly',
  QUARTERLY = 'quarterly',
  ANNUAL = 'annual',
  CUSTOM = 'custom',
}

export enum Currency {
  USD = 'USD',
  EUR = 'EUR',
  COP = 'COP',
  MXN = 'MXN',
  ARS = 'ARS',
  BRL = 'BRL',
  CLP = 'CLP',
  PEN = 'PEN',
  VES = 'VES',
}

// ============================================================================
// INTERFACES
// ============================================================================

export interface Account {
  id: string;
  userId: string;
  name: string;
  type: AccountType;
  bank?: string;
  currency: Currency;
  balance: number;
  color: string;
  icon: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Movement {
  id: string;
  userId: string;
  type: MovementType;
  amount: number;
  fromAccountId: string;
  toAccountId?: string;
  category: IncomeCategory | ExpenseCategory;
  subcategory?: string;
  date: Date;
  time?: string;
  paymentMethod: PaymentMethod;
  description: string;
  tags: string[];
  attachments: string[];
  isRecurring: boolean;
  recurrenceId?: string;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface RecurringMovement {
  id: string;
  userId: string;
  type: MovementType;
  amount: number;
  fromAccountId: string;
  toAccountId?: string;
  category: IncomeCategory | ExpenseCategory;
  description: string;
  frequency: Frequency;
  startDate: Date;
  endDate?: Date;
  nextOccurrence: Date;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Income {
  id: string;
  userId: string;
  movementId: string;
  type: IncomeType;
  amount: number;
  category: IncomeCategory;
  date: Date;
  isRecurring: boolean;
  description: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Expense {
  id: string;
  userId: string;
  movementId: string;
  type: ExpenseType;
  amount: number;
  category: ExpenseCategory;
  date: Date;
  isRecurring: boolean;
  description: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Budget {
  id: string;
  userId: string;
  category: ExpenseCategory;
  limit: number;
  spent: number;
  period: Frequency;
  startDate: Date;
  endDate?: Date;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface SavingGoal {
  id: string;
  userId: string;
  title: string;
  description?: string;
  targetAmount: number;
  currentAmount: number;
  targetDate: Date;
  priority: 'low' | 'medium' | 'high';
  status: SavingGoalStatus;
  linkedAccountId?: string;
  emoji?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Debt {
  id: string;
  userId: string;
  creditor: string;
  originalAmount: number;
  remainingBalance: number;
  interestRate: number;
  totalPayments: number;
  paymentsCompleted: number;
  nextPaymentDate: Date;
  nextPaymentAmount: number;
  status: DebtStatus;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Investment {
  id: string;
  userId: string;
  name: string;
  type: InvestmentType;
  symbol?: string;
  quantity: number;
  purchasePrice: number;
  currentPrice: number;
  totalInvested: number;
  currentValue: number;
  returnAmount: number;
  returnPercentage: number;
  purchaseDate: Date;
  linkedAccountId: string;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface FinancialMetrics {
  netWorth: number;
  totalAssets: number;
  totalLiabilities: number;
  availableCash: number;
  monthlyIncome: number;
  monthlyExpenses: number;
  monthlyBalance: number;
  accumulatedSavings: number;
  totalInvestments: number;
  totalDebt: number;
  savingsRate: number;
  debtToIncomeRatio: number;
}

export interface DashboardData {
  metrics: FinancialMetrics;
  accountsBalance: Account[];
  recentMovements: Movement[];
  budgetProgress: Budget[];
  savingGoals: SavingGoal[];
  investments: Investment[];
  debts: Debt[];
}

export interface FinancialRecommendation {
  id: string;
  type: 'savings' | 'spending' | 'investment' | 'debt' | 'budget' | 'risk';
  title: string;
  description: string;
  impact: 'high' | 'medium' | 'low';
  action?: string;
  confidence: number;
  generatedAt: Date;
}

export interface FinancialAnalysis {
  topExpenseCategories: Array<{
    category: ExpenseCategory;
    amount: number;
    percentage: number;
  }>;
  spendingTrend: {
    month: string;
    amount: number;
  }[];
  incomeTrend: {
    month: string;
    amount: number;
  }[];
  budgetStatus: {
    onTrack: number;
    warning: number;
    exceeded: number;
  };
  recommendations: FinancialRecommendation[];
  projectedEndOfMonth: number;
  monthlyChangePercentage: number;
}

// ============================================================================
// FORM INTERFACES
// ============================================================================

export interface CreateAccountRequest {
  name: string;
  type: AccountType;
  bank?: string;
  currency: Currency;
  balance: number;
  color: string;
  icon: string;
}

export interface CreateMovementRequest {
  type: MovementType;
  amount: number;
  fromAccountId: string;
  toAccountId?: string;
  category: IncomeCategory | ExpenseCategory;
  subcategory?: string;
  date: Date;
  paymentMethod: PaymentMethod;
  description: string;
  tags?: string[];
}

export interface CreateBudgetRequest {
  category: ExpenseCategory;
  limit: number;
  period: Frequency;
  startDate: Date;
}

export interface CreateSavingGoalRequest {
  title: string;
  description?: string;
  targetAmount: number;
  targetDate: Date;
  priority: 'low' | 'medium' | 'high';
  emoji?: string;
}

export interface CreateDebtRequest {
  creditor: string;
  originalAmount: number;
  interestRate: number;
  totalPayments: number;
  nextPaymentDate: Date;
}

export interface CreateInvestmentRequest {
  name: string;
  type: InvestmentType;
  symbol?: string;
  quantity: number;
  purchasePrice: number;
  purchaseDate: Date;
  linkedAccountId: string;
}
