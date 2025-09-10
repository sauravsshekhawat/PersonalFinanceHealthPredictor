const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8001/api';

class ApiService {
  private getAuthToken(): string | null {
    return localStorage.getItem('authToken');
  }

  private async request(endpoint: string, options: RequestInit = {}): Promise<any> {
    const token = this.getAuthToken();
    
    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` }),
        ...options.headers,
      },
      ...options,
    };

    const response = await fetch(`${API_BASE_URL}${endpoint}`, config);
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Request failed');
    }

    return response.json();
  }

  // Authentication
  async register(userData: { name: string; email: string; password: string }) {
    const result = await this.request('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
    
    if (result.token) {
      localStorage.setItem('authToken', result.token);
    }
    
    return result;
  }

  async login(credentials: { email: string; password: string }) {
    const result = await this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
    
    if (result.token) {
      localStorage.setItem('authToken', result.token);
    }
    
    return result;
  }

  logout() {
    localStorage.removeItem('authToken');
  }

  async getProfile() {
    return this.request('/auth/profile');
  }

  // Financial Profile
  async getFinancialProfile() {
    return this.request('/financial/profile');
  }

  async createOrUpdateFinancialProfile(profileData: {
    monthlyIncome: number;
    monthlyExpenses: number;
    totalDebt?: number;
    emergencyFund?: number;
    creditScore?: number;
    savingsGoal?: number;
    retirementSavings?: number;
  }) {
    return this.request('/financial/profile', {
      method: 'POST',
      body: JSON.stringify(profileData),
    });
  }

  // Income Management
  async getIncomes() {
    return this.request('/financial/incomes');
  }

  async addIncome(incomeData: {
    source: string;
    amount: number;
    frequency: string;
    isActive?: boolean;
    description?: string;
  }) {
    return this.request('/financial/incomes', {
      method: 'POST',
      body: JSON.stringify(incomeData),
    });
  }

  async deleteIncome(incomeId: string) {
    return this.request(`/financial/incomes/${incomeId}`, {
      method: 'DELETE',
    });
  }

  // Expense Management
  async getExpenses() {
    return this.request('/financial/expenses');
  }

  async addExpense(expenseData: {
    category: string;
    amount: number;
    frequency: string;
    description?: string;
    isFixed?: boolean;
  }) {
    return this.request('/financial/expenses', {
      method: 'POST',
      body: JSON.stringify(expenseData),
    });
  }

  async deleteExpense(expenseId: string) {
    return this.request(`/financial/expenses/${expenseId}`, {
      method: 'DELETE',
    });
  }

  // Credit Card Management
  async getCreditCards() {
    return this.request('/financial/credit-cards');
  }

  async addCreditCard(cardData: {
    name: string;
    balance: number;
    creditLimit: number;
    interestRate: number;
    minPayment: number;
    dueDate?: number;
  }) {
    return this.request('/financial/credit-cards', {
      method: 'POST',
      body: JSON.stringify(cardData),
    });
  }

  async deleteCreditCard(cardId: string) {
    return this.request(`/financial/credit-cards/${cardId}`, {
      method: 'DELETE',
    });
  }

  // Loan Management
  async getLoans() {
    return this.request('/financial/loans');
  }

  async addLoan(loanData: {
    name: string;
    type: string;
    balance: number;
    originalAmount: number;
    interestRate: number;
    monthlyPayment: number;
    remainingTerm?: number;
    dueDate?: number;
  }) {
    return this.request('/financial/loans', {
      method: 'POST',
      body: JSON.stringify(loanData),
    });
  }

  async deleteLoan(loanId: string) {
    return this.request(`/financial/loans/${loanId}`, {
      method: 'DELETE',
    });
  }

  // Predictions and AI
  async getHealthScore() {
    return this.request('/predictions/health-score');
  }

  async getDistressRisk() {
    return this.request('/predictions/distress-risk');
  }

  async getComprehensivePredictions() {
    return this.request('/predictions/comprehensive');
  }

  async getRecommendations() {
    return this.request('/predictions/recommendations');
  }

  // Financial Calculations
  async calculateHealthScore() {
    return this.request('/financial/calculate', {
      method: 'POST',
    });
  }

  // Goals Management
  async getGoals() {
    return this.request('/goals');
  }

  async addGoal(goalData: {
    name: string;
    type: string;
    targetAmount: number;
    targetDate?: string;
    priority?: string;
    description?: string;
  }) {
    return this.request('/goals', {
      method: 'POST',
      body: JSON.stringify(goalData),
    });
  }

  async updateGoal(goalId: string, goalData: Partial<{
    name: string;
    targetAmount: number;
    currentAmount: number;
    targetDate: string;
    priority: string;
    status: string;
    description: string;
  }>) {
    return this.request(`/goals/${goalId}`, {
      method: 'PUT',
      body: JSON.stringify(goalData),
    });
  }

  async deleteGoal(goalId: string) {
    return this.request(`/goals/${goalId}`, {
      method: 'DELETE',
    });
  }
}

export const apiService = new ApiService();
export default apiService;