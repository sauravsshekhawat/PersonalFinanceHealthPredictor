import { Frequency, FinancialHealthMetrics, FinancialProfile } from '../types';

export function convertToMonthlyAmount(amount: number, frequency: Frequency): number {
  switch (frequency) {
    case Frequency.WEEKLY:
      return amount * 4.33;
    case Frequency.BIWEEKLY:
      return amount * 2.17;
    case Frequency.MONTHLY:
      return amount;
    case Frequency.QUARTERLY:
      return amount / 3;
    case Frequency.ANNUALLY:
      return amount / 12;
    default:
      return amount;
  }
}

export function calculateAnnualAmount(amount: number, frequency: Frequency): number {
  switch (frequency) {
    case Frequency.WEEKLY:
      return amount * 52;
    case Frequency.BIWEEKLY:
      return amount * 26;
    case Frequency.MONTHLY:
      return amount * 12;
    case Frequency.QUARTERLY:
      return amount * 4;
    case Frequency.ANNUALLY:
      return amount;
    default:
      return amount * 12;
  }
}

export function calculateFinancialHealthMetrics(profile: FinancialProfile): FinancialHealthMetrics {
  const monthlyIncome = profile.monthlyIncome;
  const monthlyExpenses = profile.monthlyExpenses;
  const totalDebt = profile.totalDebt || 0;
  const emergencyFund = profile.emergencyFund || 0;
  
  // Calculate total monthly debt payments
  const totalMonthlyDebtPayments = profile.creditCards.reduce((sum, card) => sum + card.minPayment, 0) +
                                   profile.loans.reduce((sum, loan) => sum + loan.monthlyPayment, 0);

  // Calculate credit utilization
  const totalCreditUsed = profile.creditCards.reduce((sum, card) => sum + card.balance, 0);
  const totalCreditLimit = profile.creditCards.reduce((sum, card) => sum + card.creditLimit, 0);
  const creditUtilizationRatio = totalCreditLimit > 0 ? (totalCreditUsed / totalCreditLimit) * 100 : 0;

  // Calculate ratios
  const debtToIncomeRatio = monthlyIncome > 0 ? (totalMonthlyDebtPayments / monthlyIncome) * 100 : 0;
  const emergencyFundRatio = monthlyExpenses > 0 ? emergencyFund / monthlyExpenses : 0;
  const savingsRate = monthlyIncome > 0 ? ((monthlyIncome - monthlyExpenses) / monthlyIncome) * 100 : 0;
  const debtServiceRatio = monthlyIncome > 0 ? (totalMonthlyDebtPayments / monthlyIncome) * 100 : 0;
  
  // Calculate net worth (simplified)
  const netWorth = emergencyFund + (profile.retirementSavings || 0) - totalDebt;
  const monthlyBalance = monthlyIncome - monthlyExpenses;

  return {
    debtToIncomeRatio: Math.round(debtToIncomeRatio * 100) / 100,
    emergencyFundRatio: Math.round(emergencyFundRatio * 100) / 100,
    creditUtilizationRatio: Math.round(creditUtilizationRatio * 100) / 100,
    savingsRate: Math.round(savingsRate * 100) / 100,
    debtServiceRatio: Math.round(debtServiceRatio * 100) / 100,
    netWorth: Math.round(netWorth * 100) / 100,
    monthlyBalance: Math.round(monthlyBalance * 100) / 100,
  };
}

export function calculateFinancialHealthScore(metrics: FinancialHealthMetrics, creditScore?: number): number {
  let score = 100;

  // Debt-to-income ratio (25% weight)
  if (metrics.debtToIncomeRatio > 40) {
    score -= 25;
  } else if (metrics.debtToIncomeRatio > 28) {
    score -= 15;
  } else if (metrics.debtToIncomeRatio > 20) {
    score -= 8;
  }

  // Emergency fund ratio (20% weight)
  if (metrics.emergencyFundRatio < 1) {
    score -= 20;
  } else if (metrics.emergencyFundRatio < 3) {
    score -= 10;
  } else if (metrics.emergencyFundRatio < 6) {
    score -= 5;
  }

  // Credit utilization (20% weight)
  if (metrics.creditUtilizationRatio > 80) {
    score -= 20;
  } else if (metrics.creditUtilizationRatio > 50) {
    score -= 15;
  } else if (metrics.creditUtilizationRatio > 30) {
    score -= 10;
  }

  // Savings rate (15% weight)
  if (metrics.savingsRate < 0) {
    score -= 15;
  } else if (metrics.savingsRate < 10) {
    score -= 8;
  } else if (metrics.savingsRate < 20) {
    score -= 3;
  }

  // Credit score (20% weight)
  if (creditScore) {
    if (creditScore < 580) {
      score -= 20;
    } else if (creditScore < 670) {
      score -= 10;
    } else if (creditScore < 740) {
      score -= 5;
    }
  } else {
    // Penalize missing credit score
    score -= 10;
  }

  return Math.max(0, Math.min(100, Math.round(score)));
}

export function formatCurrency(amount: number, currency = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
  }).format(amount);
}

export function formatPercentage(value: number, decimals = 1): string {
  return `${value.toFixed(decimals)}%`;
}

export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export function validatePassword(password: string): { isValid: boolean; errors: string[] } {
  const errors: string[] = [];
  
  if (password.length < 8) {
    errors.push('Password must be at least 8 characters long');
  }
  
  if (!/(?=.*[a-z])/.test(password)) {
    errors.push('Password must contain at least one lowercase letter');
  }
  
  if (!/(?=.*[A-Z])/.test(password)) {
    errors.push('Password must contain at least one uppercase letter');
  }
  
  if (!/(?=.*\d)/.test(password)) {
    errors.push('Password must contain at least one number');
  }
  
  if (!/(?=.*[@$!%*?&])/.test(password)) {
    errors.push('Password must contain at least one special character (@$!%*?&)');
  }
  
  return {
    isValid: errors.length === 0,
    errors,
  };
}