export interface User {
  id: string;
  email: string;
  name: string;
  createdAt: string;
}

export interface AuthResponse {
  user: User;
  token: string;
  expiresAt: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
}

export interface FinancialProfile {
  id: string;
  userId: string;
  monthlyIncome: number;
  monthlyExpenses: number;
  totalDebt?: number;
  emergencyFund?: number;
  creditScore?: number;
  savingsGoal?: number;
  retirementSavings?: number;
  createdAt: string;
  updatedAt: string;
  creditCards: CreditCard[];
  loans: Loan[];
  expenses: Expense[];
  incomes: Income[];
}

export interface CreditCard {
  id: string;
  profileId: string;
  name: string;
  balance: number;
  creditLimit: number;
  interestRate: number;
  minPayment: number;
  dueDate?: number;
}

export interface Loan {
  id: string;
  profileId: string;
  name: string;
  type: LoanType;
  balance: number;
  originalAmount: number;
  interestRate: number;
  monthlyPayment: number;
  remainingTerm?: number;
  dueDate?: number;
}

export interface Income {
  id: string;
  profileId: string;
  source: string;
  amount: number;
  frequency: Frequency;
  isActive: boolean;
  description?: string;
  createdAt: string;
}

export interface Expense {
  id: string;
  profileId: string;
  category: string;
  amount: number;
  frequency: Frequency;
  description?: string;
  isFixed: boolean;
  createdAt: string;
}

export interface Prediction {
  id: string;
  userId: string;
  healthScore: number;
  distressRisk: DistressRisk;
  monthsToTrouble?: number;
  confidence: number;
  recommendations: string[];
  modelVersion?: string;
  createdAt: string;
}

export interface Goal {
  id: string;
  userId: string;
  name: string;
  type: GoalType;
  targetAmount: number;
  currentAmount: number;
  targetDate?: string;
  priority: Priority;
  status: GoalStatus;
  description?: string;
  createdAt: string;
  updatedAt: string;
}

export interface FinancialHealthMetrics {
  debtToIncomeRatio: number;
  emergencyFundRatio: number;
  creditUtilizationRatio: number;
  savingsRate: number;
  debtServiceRatio: number;
  netWorth: number;
  monthlyBalance: number;
}

export interface DebtOptimizationStrategy {
  strategy: 'avalanche' | 'snowball' | 'hybrid';
  totalInterestSaved: number;
  timeToPayoffMonths: number;
  monthlyPaymentPlan: DebtPaymentPlan[];
  projectedSavings: number;
}

export interface DebtPaymentPlan {
  debtId: string;
  debtName: string;
  currentBalance: number;
  interestRate: number;
  recommendedPayment: number;
  payoffOrder: number;
  monthsToPayoff: number;
}

export interface DashboardData {
  user: User;
  financialProfile?: FinancialProfile;
  latestPrediction?: Prediction;
  healthMetrics: FinancialHealthMetrics;
  goals: Goal[];
  recentTransactions?: Transaction[];
  monthlyTrends: MonthlyTrend[];
}

export interface Transaction {
  id: string;
  amount: number;
  description: string;
  category: string;
  date: string;
  type: 'income' | 'expense';
}

export interface MonthlyTrend {
  month: string;
  income: number;
  expenses: number;
  savings: number;
  netWorth: number;
}

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export enum LoanType {
  MORTGAGE = 'MORTGAGE',
  AUTO = 'AUTO',
  STUDENT = 'STUDENT',
  PERSONAL = 'PERSONAL',
  CREDIT_LINE = 'CREDIT_LINE',
  OTHER = 'OTHER'
}

export enum Frequency {
  WEEKLY = 'WEEKLY',
  BIWEEKLY = 'BIWEEKLY',
  MONTHLY = 'MONTHLY',
  QUARTERLY = 'QUARTERLY',
  ANNUALLY = 'ANNUALLY'
}

export enum DistressRisk {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
  CRITICAL = 'CRITICAL'
}

export enum GoalType {
  EMERGENCY_FUND = 'EMERGENCY_FUND',
  DEBT_PAYOFF = 'DEBT_PAYOFF',
  SAVINGS = 'SAVINGS',
  INVESTMENT = 'INVESTMENT',
  RETIREMENT = 'RETIREMENT',
  VACATION = 'VACATION',
  HOME_PURCHASE = 'HOME_PURCHASE',
  OTHER = 'OTHER'
}

export enum Priority {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
  CRITICAL = 'CRITICAL'
}

export enum GoalStatus {
  ACTIVE = 'ACTIVE',
  COMPLETED = 'COMPLETED',
  PAUSED = 'PAUSED',
  CANCELLED = 'CANCELLED'
}