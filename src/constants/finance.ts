/**
 * @file finance.ts
 * @description Constants, defaults, and configurations for Financial Management System
 */

import {
  AccountType,
  IncomeCategory,
  ExpenseCategory,
  InvestmentType,
  PaymentMethod,
  Frequency,
  Currency,
} from '@/types/finance';

// ============================================================================
// ACCOUNT CONFIGURATION
// ============================================================================

export const ACCOUNT_TYPE_CONFIG = {
  [AccountType.CASH]: {
    label: 'Efectivo',
    icon: '💵',
    color: '#22c55e',
    description: 'Dinero en efectivo',
  },
  [AccountType.CHECKING]: {
    label: 'Cuenta Corriente',
    icon: '🏦',
    color: '#3b82f6',
    description: 'Cuenta bancaria de transacciones',
  },
  [AccountType.SAVINGS]: {
    label: 'Cuenta de Ahorro',
    icon: '🏦',
    color: '#06b6d4',
    description: 'Cuenta de ahorro con intereses',
  },
  [AccountType.CREDIT_CARD]: {
    label: 'Tarjeta de Crédito',
    icon: '💳',
    color: '#f59e0b',
    description: 'Tarjeta de crédito',
  },
  [AccountType.DIGITAL_WALLET]: {
    label: 'Billetera Digital',
    icon: '📱',
    color: '#8b5cf6',
    description: 'PayPal, Google Pay, etc',
  },
  [AccountType.INVESTMENT]: {
    label: 'Inversión',
    icon: '📈',
    color: '#ec4899',
    description: 'Fondo de inversión o similar',
  },
  [AccountType.CRYPTOCURRENCY]: {
    label: 'Criptomoneda',
    icon: '₿',
    color: '#f97316',
    description: 'Bitcoin, Ethereum, etc',
  },
  [AccountType.OTHER]: {
    label: 'Otro',
    icon: '📊',
    color: '#6b7280',
    description: 'Otro tipo de cuenta',
  },
};

// ============================================================================
// INCOME CONFIGURATION
// ============================================================================

export const INCOME_CATEGORY_CONFIG = {
  [IncomeCategory.SALARY]: {
    label: 'Salario',
    icon: '💼',
    color: '#3b82f6',
    emoji: '💼',
  },
  [IncomeCategory.FREELANCE]: {
    label: 'Freelance',
    icon: '💻',
    color: '#8b5cf6',
    emoji: '💻',
  },
  [IncomeCategory.INVESTMENT_RETURNS]: {
    label: 'Rendimiento de Inversión',
    icon: '📈',
    color: '#10b981',
    emoji: '📈',
  },
  [IncomeCategory.BONUS]: {
    label: 'Bonificación',
    icon: '🎁',
    color: '#f59e0b',
    emoji: '🎁',
  },
  [IncomeCategory.GIFT]: {
    label: 'Regalo',
    icon: '🎉',
    color: '#ec4899',
    emoji: '🎉',
  },
  [IncomeCategory.OTHER_INCOME]: {
    label: 'Otro Ingreso',
    icon: '💰',
    color: '#6b7280',
    emoji: '💰',
  },
};

// ============================================================================
// EXPENSE CONFIGURATION
// ============================================================================

export const EXPENSE_CATEGORY_CONFIG = {
  [ExpenseCategory.FOOD]: {
    label: 'Comida',
    icon: '🍔',
    color: '#ef4444',
    emoji: '🍔',
  },
  [ExpenseCategory.TRANSPORTATION]: {
    label: 'Transporte',
    icon: '🚗',
    color: '#f97316',
    emoji: '🚗',
  },
  [ExpenseCategory.UTILITIES]: {
    label: 'Servicios',
    icon: '💡',
    color: '#eab308',
    emoji: '💡',
  },
  [ExpenseCategory.ENTERTAINMENT]: {
    label: 'Entretenimiento',
    icon: '🎬',
    color: '#ec4899',
    emoji: '🎬',
  },
  [ExpenseCategory.SHOPPING]: {
    label: 'Compras',
    icon: '🛍️',
    color: '#a855f7',
    emoji: '🛍️',
  },
  [ExpenseCategory.HEALTH]: {
    label: 'Salud',
    icon: '⚕️',
    color: '#06b6d4',
    emoji: '⚕️',
  },
  [ExpenseCategory.EDUCATION]: {
    label: 'Educación',
    icon: '🎓',
    color: '#3b82f6',
    emoji: '🎓',
  },
  [ExpenseCategory.HOUSING]: {
    label: 'Vivienda',
    icon: '🏠',
    color: '#10b981',
    emoji: '🏠',
  },
  [ExpenseCategory.INSURANCE]: {
    label: 'Seguros',
    icon: '🛡️',
    color: '#6366f1',
    emoji: '🛡️',
  },
  [ExpenseCategory.PERSONAL_CARE]: {
    label: 'Cuidado Personal',
    icon: '💅',
    color: '#f43f5e',
    emoji: '💅',
  },
  [ExpenseCategory.SUBSCRIPTIONS]: {
    label: 'Suscripciones',
    icon: '📱',
    color: '#8b5cf6',
    emoji: '📱',
  },
  [ExpenseCategory.TAXES]: {
    label: 'Impuestos',
    icon: '📋',
    color: '#64748b',
    emoji: '📋',
  },
  [ExpenseCategory.OTHER_EXPENSE]: {
    label: 'Otros Gastos',
    icon: '📌',
    color: '#6b7280',
    emoji: '📌',
  },
};

// ============================================================================
// INVESTMENT CONFIGURATION
// ============================================================================

export const INVESTMENT_TYPE_CONFIG = {
  [InvestmentType.STOCKS]: {
    label: 'Acciones',
    icon: '📈',
    color: '#3b82f6',
    emoji: '📈',
  },
  [InvestmentType.ETF]: {
    label: 'ETF',
    icon: '📊',
    color: '#06b6d4',
    emoji: '📊',
  },
  [InvestmentType.MUTUAL_FUND]: {
    label: 'Fondo Mutuo',
    icon: '💼',
    color: '#8b5cf6',
    emoji: '💼',
  },
  [InvestmentType.CDT]: {
    label: 'CDT',
    icon: '📄',
    color: '#f59e0b',
    emoji: '📄',
  },
  [InvestmentType.CRYPTOCURRENCY]: {
    label: 'Criptomoneda',
    icon: '₿',
    color: '#f97316',
    emoji: '₿',
  },
  [InvestmentType.REAL_ESTATE]: {
    label: 'Bienes Raíces',
    icon: '🏠',
    color: '#10b981',
    emoji: '🏠',
  },
  [InvestmentType.BONDS]: {
    label: 'Bonos',
    icon: '📋',
    color: '#6366f1',
    emoji: '📋',
  },
  [InvestmentType.OTHER_INVESTMENT]: {
    label: 'Otra Inversión',
    icon: '💰',
    color: '#6b7280',
    emoji: '💰',
  },
};

// ============================================================================
// PAYMENT METHOD CONFIGURATION
// ============================================================================

export const PAYMENT_METHOD_CONFIG = {
  [PaymentMethod.CASH]: {
    label: 'Efectivo',
    icon: '💵',
    color: '#22c55e',
  },
  [PaymentMethod.DEBIT_CARD]: {
    label: 'Tarjeta Débito',
    icon: '💳',
    color: '#3b82f6',
  },
  [PaymentMethod.CREDIT_CARD]: {
    label: 'Tarjeta Crédito',
    icon: '💳',
    color: '#f59e0b',
  },
  [PaymentMethod.TRANSFER]: {
    label: 'Transferencia',
    icon: '💸',
    color: '#06b6d4',
  },
  [PaymentMethod.CHECK]: {
    label: 'Cheque',
    icon: '📄',
    color: '#8b5cf6',
  },
  [PaymentMethod.DIGITAL_WALLET]: {
    label: 'Billetera Digital',
    icon: '📱',
    color: '#ec4899',
  },
  [PaymentMethod.OTHER]: {
    label: 'Otro',
    icon: '📌',
    color: '#6b7280',
  },
};

// ============================================================================
// FREQUENCY CONFIGURATION
// ============================================================================

export const FREQUENCY_CONFIG = {
  [Frequency.DAILY]: {
    label: 'Diario',
    days: 1,
  },
  [Frequency.WEEKLY]: {
    label: 'Semanal',
    days: 7,
  },
  [Frequency.BIWEEKLY]: {
    label: 'Quincenal',
    days: 14,
  },
  [Frequency.MONTHLY]: {
    label: 'Mensual',
    days: 30,
  },
  [Frequency.QUARTERLY]: {
    label: 'Trimestral',
    days: 90,
  },
  [Frequency.ANNUAL]: {
    label: 'Anual',
    days: 365,
  },
};

// ============================================================================
// BUDGET ALERT THRESHOLDS
// ============================================================================

export const BUDGET_ALERT_THRESHOLDS = {
  WARNING: 0.8, // 80%
  CRITICAL: 0.9, // 90%
  EXCEEDED: 1.0, // 100%
};

// ============================================================================
// DEFAULT VALUES
// ============================================================================

export const DEFAULT_CURRENCY = Currency.USD;

export const DEFAULT_ACCOUNT_COLOR = '#3b82f6';

export const DEFAULT_FINANCIAL_VALUES = {
  initialBalance: 0,
  monthlyBudgetLimit: 5000,
  emergencyFundTarget: 10000,
};

// ============================================================================
// VALIDATION RULES
// ============================================================================

export const FINANCE_VALIDATION = {
  minAccountBalance: -999999,
  maxAccountBalance: 999999999,
  minMovementAmount: 0.01,
  maxMovementAmount: 999999999,
  minBudgetLimit: 0.01,
  maxBudgetLimit: 999999999,
  minDebtAmount: 0.01,
  maxDebtAmount: 999999999,
  minInterestRate: 0,
  maxInterestRate: 100,
};

// ============================================================================
// CURRENCY SYMBOLS
// ============================================================================

export const CURRENCY_SYMBOLS = {
  [Currency.USD]: '$',
  [Currency.EUR]: '€',
  [Currency.COP]: '$',
  [Currency.MXN]: '$',
  [Currency.ARS]: '$',
  [Currency.BRL]: 'R$',
  [Currency.CLP]: '$',
  [Currency.PEN]: 'S/',
  [Currency.VES]: 'Bs.',
};

// ============================================================================
// DUMMY DATA FOR DEVELOPMENT
// ============================================================================

export const DUMMY_ACCOUNTS = [
  {
    id: '550e8400-e29b-41d4-a716-446655440001',
    name: 'Banco Principal',
    type: AccountType.CHECKING,
    balance: 0,
    color: '#3b82f6',
    icon: '🏦',
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440002',
    name: 'Ahorro',
    type: AccountType.SAVINGS,
    balance: 0,
    color: '#06b6d4',
    icon: '🏦',
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440003',
    name: 'Efectivo',
    type: AccountType.CASH,
    balance: 0,
    color: '#22c55e',
    icon: '💵',
  },
];

export const DUMMY_MOVEMENTS = [
  {
    id: 'mov-1',
    type: 'income',
    amount: 3000,
    category: IncomeCategory.SALARY,
    date: new Date(2026, 6, 1),
    description: 'Salario mensual',
  },
  {
    id: 'mov-2',
    type: 'expense',
    amount: 800,
    category: ExpenseCategory.HOUSING,
    date: new Date(2026, 6, 5),
    description: 'Renta del mes',
  },
  {
    id: 'mov-3',
    type: 'expense',
    amount: 200,
    category: ExpenseCategory.FOOD,
    date: new Date(2026, 6, 10),
    description: 'Compras de supermercado',
  },
];
