export const API_ENDPOINTS = {
  // Authentication
  REGISTER: '/api/auth/register',
  LOGIN: '/api/auth/login',
  PROFILE: '/api/auth/profile',
  
  // Financial Profile
  FINANCIAL_PROFILE: '/api/financial/profile',
  CALCULATE_HEALTH: '/api/financial/calculate',
  
  // Predictions
  HEALTH_SCORE: '/api/predictions/health-score',
  DISTRESS_RISK: '/api/predictions/distress-risk',
  
  // Recommendations
  DEBT_STRATEGY: '/api/recommendations/debt-strategy',
  SAVINGS_PLAN: '/api/recommendations/savings-plan',
  
  // Goals
  GOALS: '/api/goals',
} as const;

export const FINANCIAL_THRESHOLDS = {
  // Health score thresholds
  EXCELLENT_HEALTH: 85,
  GOOD_HEALTH: 70,
  FAIR_HEALTH: 55,
  POOR_HEALTH: 40,
  
  // Debt-to-income ratio thresholds
  EXCELLENT_DTI: 20,
  GOOD_DTI: 28,
  FAIR_DTI: 36,
  POOR_DTI: 40,
  
  // Emergency fund thresholds (in months)
  EXCELLENT_EMERGENCY: 6,
  GOOD_EMERGENCY: 3,
  FAIR_EMERGENCY: 1,
  
  // Credit utilization thresholds
  EXCELLENT_CREDIT_UTIL: 10,
  GOOD_CREDIT_UTIL: 30,
  FAIR_CREDIT_UTIL: 50,
  POOR_CREDIT_UTIL: 80,
  
  // Savings rate thresholds
  EXCELLENT_SAVINGS: 20,
  GOOD_SAVINGS: 15,
  FAIR_SAVINGS: 10,
  POOR_SAVINGS: 5,
  
  // Credit score thresholds
  EXCELLENT_CREDIT: 800,
  GOOD_CREDIT: 740,
  FAIR_CREDIT: 670,
  POOR_CREDIT: 580,
} as const;

export const EXPENSE_CATEGORIES = [
  'Housing',
  'Transportation',
  'Food & Groceries',
  'Utilities',
  'Healthcare',
  'Insurance',
  'Entertainment',
  'Shopping',
  'Education',
  'Debt Payments',
  'Savings & Investments',
  'Personal Care',
  'Travel',
  'Gifts & Donations',
  'Subscriptions',
  'Other',
] as const;

export const INCOME_SOURCES = [
  'Salary',
  'Hourly Wages',
  'Freelance',
  'Business Income',
  'Investment Returns',
  'Rental Income',
  'Pension',
  'Social Security',
  'Unemployment',
  'Other Government Benefits',
  'Gifts',
  'Other',
] as const;

export const DEBT_STRATEGIES = {
  AVALANCHE: {
    name: 'Debt Avalanche',
    description: 'Pay minimums on all debts, then put extra money toward the highest interest rate debt first.',
    pros: ['Saves the most money on interest', 'Mathematically optimal'],
    cons: ['May take longer to see progress', 'Requires discipline'],
  },
  SNOWBALL: {
    name: 'Debt Snowball',
    description: 'Pay minimums on all debts, then put extra money toward the smallest balance first.',
    pros: ['Quick wins build momentum', 'Psychological boost', 'Simplifies debt management'],
    cons: ['May cost more in interest', 'Not mathematically optimal'],
  },
  HYBRID: {
    name: 'Hybrid Strategy',
    description: 'Combination approach that balances interest savings with psychological wins.',
    pros: ['Balance of savings and motivation', 'Flexible approach'],
    cons: ['More complex to manage', 'Compromise between other strategies'],
  },
} as const;

export const CHART_COLORS = {
  PRIMARY: '#3b82f6',
  SUCCESS: '#22c55e',
  WARNING: '#f59e0b',
  DANGER: '#ef4444',
  INFO: '#06b6d4',
  GRAY: '#6b7280',
  PURPLE: '#8b5cf6',
  PINK: '#ec4899',
} as const;

export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  NO_CONTENT: 204,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  UNPROCESSABLE_ENTITY: 422,
  TOO_MANY_REQUESTS: 429,
  INTERNAL_SERVER_ERROR: 500,
} as const;