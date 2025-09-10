import React, { useState } from 'react';
import { Card, CardHeader, CardBody } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { CurrencyInput } from '../components/forms/CurrencyInput';

interface Goal {
  id: string;
  name: string;
  type: 'EMERGENCY_FUND' | 'DEBT_PAYOFF' | 'SAVINGS' | 'INVESTMENT' | 'RETIREMENT' | 'VACATION' | 'HOME_PURCHASE' | 'OTHER';
  targetAmount: number;
  currentAmount: number;
  targetDate?: string;
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  status: 'ACTIVE' | 'COMPLETED' | 'PAUSED' | 'CANCELLED';
  description?: string;
  monthlyContribution: number;
}

interface SavingsAccount {
  id: string;
  name: string;
  type: 'CHECKING' | 'SAVINGS' | 'INVESTMENT' | 'RETIREMENT';
  balance: number;
  interestRate?: number;
  isEmergencyFund: boolean;
}

export const SavingsGoals: React.FC = () => {
  const [goals, setGoals] = useState<Goal[]>([]);

  const [savingsAccounts, setSavingsAccounts] = useState<SavingsAccount[]>([]);

  const [newGoal, setNewGoal] = useState<Partial<Goal>>({
    name: '',
    type: 'SAVINGS',
    targetAmount: 0,
    currentAmount: 0,
    targetDate: '',
    priority: 'MEDIUM',
    status: 'ACTIVE',
    description: '',
    monthlyContribution: 0
  });

  const [newAccount, setNewAccount] = useState<Partial<SavingsAccount>>({
    name: '',
    type: 'SAVINGS',
    balance: 0,
    interestRate: 0,
    isEmergencyFund: false
  });

  const [showAddGoal, setShowAddGoal] = useState(false);
  const [showAddAccount, setShowAddAccount] = useState(false);

  const goalTypes = [
    { value: 'EMERGENCY_FUND', label: 'Emergency Fund' },
    { value: 'DEBT_PAYOFF', label: 'Debt Payoff' },
    { value: 'SAVINGS', label: 'General Savings' },
    { value: 'INVESTMENT', label: 'Investment' },
    { value: 'RETIREMENT', label: 'Retirement' },
    { value: 'VACATION', label: 'Vacation' },
    { value: 'HOME_PURCHASE', label: 'Home Purchase' },
    { value: 'OTHER', label: 'Other' }
  ];

  const accountTypes = [
    { value: 'CHECKING', label: 'Checking Account' },
    { value: 'SAVINGS', label: 'Savings Account' },
    { value: 'INVESTMENT', label: 'Investment Account' },
    { value: 'RETIREMENT', label: 'Retirement Account' }
  ];

  const priorities = [
    { value: 'LOW', label: 'Low', color: 'bg-gray-100 text-gray-800' },
    { value: 'MEDIUM', label: 'Medium', color: 'bg-blue-100 text-blue-800' },
    { value: 'HIGH', label: 'High', color: 'bg-yellow-100 text-yellow-800' },
    { value: 'CRITICAL', label: 'Critical', color: 'bg-red-100 text-red-800' }
  ];

  const addGoal = () => {
    if (newGoal.name && newGoal.targetAmount) {
      const goal: Goal = {
        id: Date.now().toString(),
        name: newGoal.name!,
        type: newGoal.type || 'SAVINGS',
        targetAmount: newGoal.targetAmount,
        currentAmount: newGoal.currentAmount || 0,
        targetDate: newGoal.targetDate || undefined,
        priority: newGoal.priority || 'MEDIUM',
        status: 'ACTIVE',
        description: newGoal.description,
        monthlyContribution: newGoal.monthlyContribution || 0
      };
      setGoals([...goals, goal]);
      setNewGoal({ name: '', type: 'SAVINGS', targetAmount: 0, currentAmount: 0, targetDate: '', priority: 'MEDIUM', status: 'ACTIVE', description: '', monthlyContribution: 0 });
      setShowAddGoal(false);
    }
  };

  const addAccount = () => {
    if (newAccount.name && newAccount.balance !== undefined) {
      const account: SavingsAccount = {
        id: Date.now().toString(),
        name: newAccount.name!,
        type: newAccount.type || 'SAVINGS',
        balance: newAccount.balance,
        interestRate: newAccount.interestRate,
        isEmergencyFund: newAccount.isEmergencyFund || false
      };
      setSavingsAccounts([...savingsAccounts, account]);
      setNewAccount({ name: '', type: 'SAVINGS', balance: 0, interestRate: 0, isEmergencyFund: false });
      setShowAddAccount(false);
    }
  };

  const updateGoalContribution = (id: string, amount: number) => {
    setGoals(goals.map(goal => 
      goal.id === id 
        ? { ...goal, currentAmount: Math.min(goal.currentAmount + amount, goal.targetAmount) }
        : goal
    ));
  };

  const removeGoal = (id: string) => {
    setGoals(goals.filter(goal => goal.id !== id));
  };

  const removeAccount = (id: string) => {
    setSavingsAccounts(savingsAccounts.filter(account => account.id !== id));
  };

  const totalSavings = savingsAccounts.reduce((sum, account) => sum + account.balance, 0);
  const emergencyFund = savingsAccounts.filter(account => account.isEmergencyFund).reduce((sum, account) => sum + account.balance, 0);
  const totalGoalTarget = goals.filter(g => g.status === 'ACTIVE').reduce((sum, goal) => sum + goal.targetAmount, 0);
  const totalGoalCurrent = goals.filter(g => g.status === 'ACTIVE').reduce((sum, goal) => sum + goal.currentAmount, 0);
  const totalMonthlyContributions = goals.filter(g => g.status === 'ACTIVE').reduce((sum, goal) => sum + goal.monthlyContribution, 0);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  const calculateMonthsToGoal = (current: number, target: number, monthlyContribution: number) => {
    if (monthlyContribution <= 0 || current >= target) return 0;
    return Math.ceil((target - current) / monthlyContribution);
  };

  const getPriorityColor = (priority: string) => {
    const priorityObj = priorities.find(p => p.value === priority);
    return priorityObj?.color || 'bg-gray-100 text-gray-800';
  };

  const getProgressColor = (percentage: number) => {
    if (percentage >= 100) return 'bg-green-500';
    if (percentage >= 75) return 'bg-blue-500';
    if (percentage >= 50) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Savings & Goals</h1>
        <p className="text-gray-600 mt-2">Track your savings accounts and manage your financial goals</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardBody className="text-center">
            <h3 className="text-sm font-medium text-gray-500 mb-2">Total Savings</h3>
            <p className="text-2xl font-bold text-green-600 financial-number">{formatCurrency(totalSavings)}</p>
            <p className="text-sm text-gray-500">{savingsAccounts.length} accounts</p>
          </CardBody>
        </Card>
        <Card>
          <CardBody className="text-center">
            <h3 className="text-sm font-medium text-gray-500 mb-2">Emergency Fund</h3>
            <p className="text-2xl font-bold text-blue-600 financial-number">{formatCurrency(emergencyFund)}</p>
            <p className="text-sm text-gray-500">Safety net</p>
          </CardBody>
        </Card>
        <Card>
          <CardBody className="text-center">
            <h3 className="text-sm font-medium text-gray-500 mb-2">Goal Progress</h3>
            <p className="text-2xl font-bold text-purple-600 financial-number">
              {totalGoalTarget > 0 ? Math.round((totalGoalCurrent / totalGoalTarget) * 100) : 0}%
            </p>
            <p className="text-sm text-gray-500">{formatCurrency(totalGoalCurrent)} / {formatCurrency(totalGoalTarget)}</p>
          </CardBody>
        </Card>
        <Card>
          <CardBody className="text-center">
            <h3 className="text-sm font-medium text-gray-500 mb-2">Monthly Contributions</h3>
            <p className="text-2xl font-bold text-orange-600 financial-number">{formatCurrency(totalMonthlyContributions)}</p>
            <p className="text-sm text-gray-500">Toward goals</p>
          </CardBody>
        </Card>
      </div>

      {/* Savings Accounts Section */}
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-semibold text-gray-900">Savings Accounts</h3>
            <Button
              variant="primary"
              size="sm"
              onClick={() => setShowAddAccount(true)}
            >
              Add Account
            </Button>
          </div>
        </CardHeader>
        <CardBody>
          {showAddAccount && (
            <div className="mb-6 p-4 bg-gray-50 rounded-lg border">
              <h4 className="font-medium text-gray-900 mb-4">Add New Savings Account</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="form-label">Account Name</label>
                  <input
                    type="text"
                    value={newAccount.name || ''}
                    onChange={(e) => setNewAccount({ ...newAccount, name: e.target.value })}
                    placeholder="e.g., High Yield Savings"
                    className="form-input"
                  />
                </div>
                <div>
                  <label className="form-label">Account Type</label>
                  <select
                    value={newAccount.type || 'SAVINGS'}
                    onChange={(e) => setNewAccount({ ...newAccount, type: e.target.value as any })}
                    className="form-input"
                  >
                    {accountTypes.map((type) => (
                      <option key={type.value} value={type.value}>
                        {type.label}
                      </option>
                    ))}
                  </select>
                </div>
                <CurrencyInput
                  value={newAccount.balance || 0}
                  onChange={(balance) => setNewAccount({ ...newAccount, balance })}
                  label="Current Balance"
                  placeholder="0.00"
                />
                <div>
                  <label className="form-label">Interest Rate (%)</label>
                  <input
                    type="number"
                    step="0.1"
                    value={newAccount.interestRate || ''}
                    onChange={(e) => setNewAccount({ ...newAccount, interestRate: parseFloat(e.target.value) || 0 })}
                    placeholder="4.5"
                    className="form-input"
                  />
                </div>
              </div>
              <div className="flex items-center mt-4">
                <input
                  type="checkbox"
                  id="emergencyFund"
                  checked={newAccount.isEmergencyFund}
                  onChange={(e) => setNewAccount({ ...newAccount, isEmergencyFund: e.target.checked })}
                  className="mr-2"
                />
                <label htmlFor="emergencyFund" className="text-sm text-gray-700">
                  This is part of my emergency fund
                </label>
              </div>
              <div className="flex gap-3 mt-4">
                <Button variant="primary" onClick={addAccount}>Add Account</Button>
                <Button variant="outline" onClick={() => setShowAddAccount(false)}>Cancel</Button>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {savingsAccounts.map((account) => (
              <div key={account.id} className="border rounded-lg p-4 bg-white">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h4 className="font-medium text-gray-900">{account.name}</h4>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs">
                        {accountTypes.find(t => t.value === account.type)?.label}
                      </span>
                      {account.isEmergencyFund && (
                        <span className="px-2 py-1 bg-green-100 text-green-800 rounded text-xs">
                          Emergency Fund
                        </span>
                      )}
                    </div>
                  </div>
                  <button
                    onClick={() => removeAccount(account.id)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Balance:</span>
                    <span className="font-semibold text-green-600 financial-number">
                      {formatCurrency(account.balance)}
                    </span>
                  </div>
                  {account.interestRate && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Interest Rate:</span>
                      <span className="font-medium text-gray-900">{account.interestRate}%</span>
                    </div>
                  )}
                  {account.interestRate && (
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Annual Interest:</span>
                      <span className="text-green-600 financial-number">
                        {formatCurrency(account.balance * (account.interestRate / 100))}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardBody>
      </Card>

      {/* Financial Goals Section */}
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-semibold text-gray-900">Financial Goals</h3>
            <Button
              variant="primary"
              size="sm"
              onClick={() => setShowAddGoal(true)}
            >
              Add Goal
            </Button>
          </div>
        </CardHeader>
        <CardBody>
          {showAddGoal && (
            <div className="mb-6 p-4 bg-gray-50 rounded-lg border">
              <h4 className="font-medium text-gray-900 mb-4">Add New Financial Goal</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="form-label">Goal Name</label>
                  <input
                    type="text"
                    value={newGoal.name || ''}
                    onChange={(e) => setNewGoal({ ...newGoal, name: e.target.value })}
                    placeholder="e.g., Emergency Fund"
                    className="form-input"
                  />
                </div>
                <div>
                  <label className="form-label">Goal Type</label>
                  <select
                    value={newGoal.type || 'SAVINGS'}
                    onChange={(e) => setNewGoal({ ...newGoal, type: e.target.value as any })}
                    className="form-input"
                  >
                    {goalTypes.map((type) => (
                      <option key={type.value} value={type.value}>
                        {type.label}
                      </option>
                    ))}
                  </select>
                </div>
                <CurrencyInput
                  value={newGoal.targetAmount || 0}
                  onChange={(targetAmount) => setNewGoal({ ...newGoal, targetAmount })}
                  label="Target Amount"
                  placeholder="0.00"
                />
                <CurrencyInput
                  value={newGoal.currentAmount || 0}
                  onChange={(currentAmount) => setNewGoal({ ...newGoal, currentAmount })}
                  label="Current Amount"
                  placeholder="0.00"
                />
                <div>
                  <label className="form-label">Target Date (Optional)</label>
                  <input
                    type="date"
                    value={newGoal.targetDate || ''}
                    onChange={(e) => setNewGoal({ ...newGoal, targetDate: e.target.value })}
                    className="form-input"
                  />
                </div>
                <div>
                  <label className="form-label">Priority</label>
                  <select
                    value={newGoal.priority || 'MEDIUM'}
                    onChange={(e) => setNewGoal({ ...newGoal, priority: e.target.value as any })}
                    className="form-input"
                  >
                    {priorities.map((priority) => (
                      <option key={priority.value} value={priority.value}>
                        {priority.label}
                      </option>
                    ))}
                  </select>
                </div>
                <CurrencyInput
                  value={newGoal.monthlyContribution || 0}
                  onChange={(monthlyContribution) => setNewGoal({ ...newGoal, monthlyContribution })}
                  label="Monthly Contribution"
                  placeholder="0.00"
                />
                <div>
                  <label className="form-label">Description (Optional)</label>
                  <input
                    type="text"
                    value={newGoal.description || ''}
                    onChange={(e) => setNewGoal({ ...newGoal, description: e.target.value })}
                    placeholder="Goal details"
                    className="form-input"
                  />
                </div>
              </div>
              <div className="flex gap-3 mt-4">
                <Button variant="primary" onClick={addGoal}>Add Goal</Button>
                <Button variant="outline" onClick={() => setShowAddGoal(false)}>Cancel</Button>
              </div>
            </div>
          )}

          <div className="space-y-4">
            {goals.filter(g => g.status === 'ACTIVE').map((goal) => {
              const progress = (goal.currentAmount / goal.targetAmount) * 100;
              const monthsToGoal = calculateMonthsToGoal(goal.currentAmount, goal.targetAmount, goal.monthlyContribution);
              
              return (
                <div key={goal.id} className="border rounded-lg p-6 bg-white">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h4 className="font-semibold text-gray-900 text-lg">{goal.name}</h4>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="px-2 py-1 bg-purple-100 text-purple-800 rounded text-xs">
                          {goalTypes.find(t => t.value === goal.type)?.label}
                        </span>
                        <span className={`px-2 py-1 rounded text-xs ${getPriorityColor(goal.priority)}`}>
                          {goal.priority}
                        </span>
                        {goal.targetDate && (
                          <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded text-xs">
                            Due: {new Date(goal.targetDate).toLocaleDateString()}
                          </span>
                        )}
                      </div>
                      {goal.description && (
                        <p className="text-gray-600 mt-2">{goal.description}</p>
                      )}
                    </div>
                    <button
                      onClick={() => removeGoal(goal.id)}
                      className="text-red-500 hover:text-red-700"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>

                  {/* Progress Section */}
                  <div className="mb-4">
                    <div className="flex justify-between text-sm mb-2">
                      <span className="font-medium text-gray-900">
                        Progress: {formatCurrency(goal.currentAmount)} / {formatCurrency(goal.targetAmount)}
                      </span>
                      <span className="font-semibold text-purple-600">{Math.round(progress)}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div
                        className={`h-3 rounded-full transition-all duration-500 ${getProgressColor(progress)}`}
                        style={{ width: `${Math.min(progress, 100)}%` }}
                      />
                    </div>
                  </div>

                  {/* Goal Details */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                    <div>
                      <p className="text-xs text-gray-500">Remaining</p>
                      <p className="font-semibold text-gray-900 financial-number">
                        {formatCurrency(goal.targetAmount - goal.currentAmount)}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Monthly Contribution</p>
                      <p className="font-semibold text-green-600 financial-number">
                        {formatCurrency(goal.monthlyContribution)}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Time to Goal</p>
                      <p className="font-semibold text-blue-600">
                        {monthsToGoal > 0 
                          ? `${Math.floor(monthsToGoal / 12)}y ${monthsToGoal % 12}m`
                          : progress >= 100 ? 'Complete!' : 'Add contributions'
                        }
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Completion</p>
                      <p className="font-semibold text-purple-600">{Math.round(progress)}%</p>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => updateGoalContribution(goal.id, 50)}
                    >
                      +$50
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => updateGoalContribution(goal.id, 100)}
                    >
                      +$100
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => updateGoalContribution(goal.id, goal.monthlyContribution)}
                    >
                      +Monthly
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        </CardBody>
      </Card>

      {/* Savings Strategy */}
      <Card>
        <CardHeader>
          <h3 className="text-lg font-semibold text-gray-900">Savings Strategy</h3>
        </CardHeader>
        <CardBody>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-medium text-gray-900 mb-3">Emergency Fund Status</h4>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Current Emergency Fund:</span>
                  <span className="font-semibold financial-number">{formatCurrency(emergencyFund)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Monthly Expenses (Est.):</span>
                  <span className="font-medium financial-number">$3,200</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Months Covered:</span>
                  <span className={`font-medium ${
                    emergencyFund >= 19200 ? 'text-green-600' : 
                    emergencyFund >= 9600 ? 'text-yellow-600' : 'text-red-600'
                  }`}>
                    {Math.round(emergencyFund / 3200 * 10) / 10} months
                  </span>
                </div>
                <div className="pt-2 border-t">
                  <div className="text-sm text-gray-600">
                    <strong>Recommendation:</strong> {
                      emergencyFund >= 19200 ? 'Great job! Your emergency fund is well-funded.' :
                      emergencyFund >= 9600 ? 'Good progress. Consider building to 6 months of expenses.' :
                      'Focus on building your emergency fund to at least 3-6 months of expenses.'
                    }
                  </div>
                </div>
              </div>
            </div>
            <div>
              <h4 className="font-medium text-gray-900 mb-3">Goal Priority Analysis</h4>
              <div className="space-y-3">
                {priorities.map((priority) => {
                  const goalsInPriority = goals.filter(g => g.priority === priority.value && g.status === 'ACTIVE');
                  const totalAmount = goalsInPriority.reduce((sum, g) => sum + (g.targetAmount - g.currentAmount), 0);
                  
                  return (
                    <div key={priority.value} className="flex justify-between">
                      <span className="text-gray-600">{priority.label} Priority:</span>
                      <div className="text-right">
                        <span className="font-medium">{goalsInPriority.length} goals</span>
                        <div className="text-sm text-gray-500 financial-number">
                          {formatCurrency(totalAmount)} needed
                        </div>
                      </div>
                    </div>
                  );
                })}
                <div className="pt-2 border-t">
                  <div className="text-sm text-gray-600">
                    <strong>Tip:</strong> Focus on critical and high priority goals first, while maintaining minimum contributions to others.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardBody>
      </Card>
    </div>
  );
};