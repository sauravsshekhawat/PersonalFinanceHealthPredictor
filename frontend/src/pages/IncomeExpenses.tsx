import React, { useState, useEffect } from 'react';
import { Card, CardHeader, CardBody } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { CurrencyInput } from '../components/forms/CurrencyInput';
import { apiService } from '../services/api';

interface Income {
  id: string;
  source: string;
  amount: number;
  frequency: 'WEEKLY' | 'BIWEEKLY' | 'MONTHLY' | 'QUARTERLY' | 'ANNUALLY';
  isActive: boolean;
  description?: string;
}

interface Expense {
  id: string;
  category: string;
  amount: number;
  frequency: 'WEEKLY' | 'BIWEEKLY' | 'MONTHLY' | 'QUARTERLY' | 'ANNUALLY';
  description?: string;
  isFixed: boolean;
}

export const IncomeExpenses: React.FC = () => {
  const [incomes, setIncomes] = useState<Income[]>([]);
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(true);

  const [newIncome, setNewIncome] = useState<Partial<Income>>({
    source: '',
    amount: 0,
    frequency: 'MONTHLY',
    isActive: true,
    description: ''
  });

  const [newExpense, setNewExpense] = useState<Partial<Expense>>({
    category: '',
    amount: 0,
    frequency: 'MONTHLY',
    description: '',
    isFixed: false
  });

  const [showAddIncome, setShowAddIncome] = useState(false);
  const [showAddExpense, setShowAddExpense] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const [incomesResult, expensesResult] = await Promise.all([
          apiService.getIncomes(),
          apiService.getExpenses()
        ]);
        
        setIncomes(incomesResult.incomes || []);
        setExpenses(expensesResult.expenses || []);
      } catch (error) {
        console.error('Error loading data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const expenseCategories = [
    'Housing', 'Transportation', 'Food', 'Utilities', 
    'Insurance', 'Healthcare', 'Entertainment', 'Other'
  ];

  const frequencies = [
    { value: 'WEEKLY', label: 'Weekly' },
    { value: 'BIWEEKLY', label: 'Bi-weekly' },
    { value: 'MONTHLY', label: 'Monthly' },
    { value: 'QUARTERLY', label: 'Quarterly' },
    { value: 'ANNUALLY', label: 'Annually' }
  ];

  const addIncome = async () => {
    if (newIncome.source && newIncome.amount) {
      try {
        const result = await apiService.addIncome({
          source: newIncome.source!,
          amount: newIncome.amount,
          frequency: newIncome.frequency || 'MONTHLY',
          isActive: newIncome.isActive ?? true,
          description: newIncome.description
        });
        
        setIncomes([...incomes, result.income]);
        setNewIncome({ source: '', amount: 0, frequency: 'MONTHLY', isActive: true, description: '' });
        setShowAddIncome(false);
      } catch (error) {
        console.error('Error adding income:', error);
      }
    }
  };

  const addExpense = async () => {
    if (newExpense.category && newExpense.amount) {
      try {
        const result = await apiService.addExpense({
          category: newExpense.category!,
          amount: newExpense.amount,
          frequency: newExpense.frequency || 'MONTHLY',
          description: newExpense.description,
          isFixed: newExpense.isFixed ?? false
        });
        
        setExpenses([...expenses, result.expense]);
        setNewExpense({ category: '', amount: 0, frequency: 'MONTHLY', description: '', isFixed: false });
        setShowAddExpense(false);
      } catch (error) {
        console.error('Error adding expense:', error);
      }
    }
  };

  const removeIncome = async (id: string) => {
    try {
      await apiService.deleteIncome(id);
      setIncomes(incomes.filter(income => income.id !== id));
    } catch (error) {
      console.error('Error removing income:', error);
    }
  };

  const removeExpense = async (id: string) => {
    try {
      await apiService.deleteExpense(id);
      setExpenses(expenses.filter(expense => expense.id !== id));
    } catch (error) {
      console.error('Error removing expense:', error);
    }
  };

  const convertToMonthly = (amount: number, frequency: string) => {
    const multipliers = {
      'WEEKLY': 4.33,
      'BIWEEKLY': 2.17,
      'MONTHLY': 1,
      'QUARTERLY': 0.33,
      'ANNUALLY': 0.083
    };
    return amount * (multipliers[frequency as keyof typeof multipliers] || 1);
  };

  const totalMonthlyIncome = incomes.reduce((sum, income) => 
    sum + convertToMonthly(income.amount, income.frequency), 0
  );

  const totalMonthlyExpenses = expenses.reduce((sum, expense) => 
    sum + convertToMonthly(expense.amount, expense.frequency), 0
  );

  const netCashFlow = totalMonthlyIncome - totalMonthlyExpenses;

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Income & Expenses</h1>
        <p className="text-gray-600 mt-2">Manage your monthly income sources and expense categories</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardBody className="text-center">
            <h3 className="text-sm font-medium text-gray-500 mb-2">Total Monthly Income</h3>
            <p className="text-2xl font-bold text-green-600 financial-number">{formatCurrency(totalMonthlyIncome)}</p>
            <p className="text-sm text-gray-500">{incomes.length} sources</p>
          </CardBody>
        </Card>
        <Card>
          <CardBody className="text-center">
            <h3 className="text-sm font-medium text-gray-500 mb-2">Total Monthly Expenses</h3>
            <p className="text-2xl font-bold text-red-600 financial-number">{formatCurrency(totalMonthlyExpenses)}</p>
            <p className="text-sm text-gray-500">{expenses.length} categories</p>
          </CardBody>
        </Card>
        <Card>
          <CardBody className="text-center">
            <h3 className="text-sm font-medium text-gray-500 mb-2">Net Cash Flow</h3>
            <p className={`text-2xl font-bold financial-number ${netCashFlow >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {formatCurrency(netCashFlow)}
            </p>
            <p className="text-sm text-gray-500">
              {netCashFlow >= 0 ? 'Surplus' : 'Deficit'}
            </p>
          </CardBody>
        </Card>
      </div>

      {/* Income Section */}
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-semibold text-gray-900">Income Sources</h3>
            <Button
              variant="primary"
              size="sm"
              onClick={() => setShowAddIncome(true)}
            >
              Add Income
            </Button>
          </div>
        </CardHeader>
        <CardBody>
          {showAddIncome && (
            <div className="mb-6 p-4 bg-gray-50 rounded-lg border">
              <h4 className="font-medium text-gray-900 mb-4">Add New Income Source</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="form-label">Source Name</label>
                  <input
                    type="text"
                    value={newIncome.source || ''}
                    onChange={(e) => setNewIncome({ ...newIncome, source: e.target.value })}
                    placeholder="e.g., Primary Salary, Freelance"
                    className="form-input"
                  />
                </div>
                <CurrencyInput
                  value={newIncome.amount || 0}
                  onChange={(amount) => setNewIncome({ ...newIncome, amount })}
                  label="Amount"
                  placeholder="0.00"
                />
                <div>
                  <label className="form-label">Frequency</label>
                  <select
                    value={newIncome.frequency || 'MONTHLY'}
                    onChange={(e) => setNewIncome({ ...newIncome, frequency: e.target.value as any })}
                    className="form-input"
                  >
                    {frequencies.map((freq) => (
                      <option key={freq.value} value={freq.value}>
                        {freq.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="form-label">Description (Optional)</label>
                  <input
                    type="text"
                    value={newIncome.description || ''}
                    onChange={(e) => setNewIncome({ ...newIncome, description: e.target.value })}
                    placeholder="Additional details"
                    className="form-input"
                  />
                </div>
              </div>
              <div className="flex items-center mt-4">
                <input
                  type="checkbox"
                  id="active"
                  checked={newIncome.isActive}
                  onChange={(e) => setNewIncome({ ...newIncome, isActive: e.target.checked })}
                  className="mr-2"
                />
                <label htmlFor="active" className="text-sm text-gray-700">Active income source</label>
              </div>
              <div className="flex gap-3 mt-4">
                <Button variant="primary" onClick={addIncome}>Add Income</Button>
                <Button variant="outline" onClick={() => setShowAddIncome(false)}>Cancel</Button>
              </div>
            </div>
          )}

          {incomes.length === 0 ? (
            <div className="text-center py-8">
              <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
              </svg>
              <p className="text-gray-600 mt-4">No income sources added yet</p>
              <p className="text-gray-500 text-sm mt-2">Click "Add Income" to track your income sources</p>
            </div>
          ) : (
            <div className="space-y-3">
              {incomes.map((income) => (
                <div key={income.id} className="flex items-center justify-between p-4 border rounded-lg bg-white">
                  <div className="flex-1">
                    <div className="flex items-center">
                      <h4 className="font-medium text-gray-900">{income.source}</h4>
                      {!income.isActive && (
                        <span className="ml-2 px-2 py-1 text-xs bg-gray-100 text-gray-600 rounded">Inactive</span>
                      )}
                    </div>
                    {income.description && (
                      <p className="text-sm text-gray-600">{income.description}</p>
                    )}
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-green-600 financial-number">
                      {formatCurrency(income.amount)} / {income.frequency.toLowerCase()}
                    </p>
                    <p className="text-sm text-gray-500">
                      {formatCurrency(convertToMonthly(income.amount, income.frequency))} monthly
                    </p>
                  </div>
                  <button
                    onClick={() => removeIncome(income.id)}
                    className="ml-4 text-red-500 hover:text-red-700"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          )}
        </CardBody>
      </Card>

      {/* Expenses Section */}
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-semibold text-gray-900">Expense Categories</h3>
            <Button
              variant="primary"
              size="sm"
              onClick={() => setShowAddExpense(true)}
            >
              Add Expense
            </Button>
          </div>
        </CardHeader>
        <CardBody>
          {showAddExpense && (
            <div className="mb-6 p-4 bg-gray-50 rounded-lg border">
              <h4 className="font-medium text-gray-900 mb-4">Add New Expense</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="form-label">Category</label>
                  <select
                    value={newExpense.category || ''}
                    onChange={(e) => setNewExpense({ ...newExpense, category: e.target.value })}
                    className="form-input"
                  >
                    <option value="">Select category</option>
                    {expenseCategories.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </div>
                <CurrencyInput
                  value={newExpense.amount || 0}
                  onChange={(amount) => setNewExpense({ ...newExpense, amount })}
                  label="Amount"
                  placeholder="0.00"
                />
                <div>
                  <label className="form-label">Frequency</label>
                  <select
                    value={newExpense.frequency || 'MONTHLY'}
                    onChange={(e) => setNewExpense({ ...newExpense, frequency: e.target.value as any })}
                    className="form-input"
                  >
                    {frequencies.map((freq) => (
                      <option key={freq.value} value={freq.value}>
                        {freq.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="form-label">Description (Optional)</label>
                  <input
                    type="text"
                    value={newExpense.description || ''}
                    onChange={(e) => setNewExpense({ ...newExpense, description: e.target.value })}
                    placeholder="Additional details"
                    className="form-input"
                  />
                </div>
              </div>
              <div className="flex items-center mt-4">
                <input
                  type="checkbox"
                  id="fixed"
                  checked={newExpense.isFixed}
                  onChange={(e) => setNewExpense({ ...newExpense, isFixed: e.target.checked })}
                  className="mr-2"
                />
                <label htmlFor="fixed" className="text-sm text-gray-700">Fixed expense</label>
              </div>
              <div className="flex gap-3 mt-4">
                <Button variant="primary" onClick={addExpense}>Add Expense</Button>
                <Button variant="outline" onClick={() => setShowAddExpense(false)}>Cancel</Button>
              </div>
            </div>
          )}

          {expenses.length === 0 ? (
            <div className="text-center py-8">
              <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              <p className="text-gray-600 mt-4">No expenses added yet</p>
              <p className="text-gray-500 text-sm mt-2">Click "Add Expense" to track your spending categories</p>
            </div>
          ) : (
            <div className="space-y-3">
              {expenses.map((expense) => (
                <div key={expense.id} className="flex items-center justify-between p-4 border rounded-lg bg-white">
                  <div className="flex-1">
                    <div className="flex items-center">
                      <h4 className="font-medium text-gray-900">{expense.category}</h4>
                      {expense.isFixed && (
                        <span className="ml-2 px-2 py-1 text-xs bg-blue-100 text-blue-600 rounded">Fixed</span>
                      )}
                    </div>
                    {expense.description && (
                      <p className="text-sm text-gray-600">{expense.description}</p>
                    )}
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-red-600 financial-number">
                      {formatCurrency(expense.amount)} / {expense.frequency.toLowerCase()}
                    </p>
                    <p className="text-sm text-gray-500">
                      {formatCurrency(convertToMonthly(expense.amount, expense.frequency))} monthly
                    </p>
                  </div>
                  <button
                    onClick={() => removeExpense(expense.id)}
                    className="ml-4 text-red-500 hover:text-red-700"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          )}
        </CardBody>
      </Card>

      {/* Cash Flow Analysis */}
      {(incomes.length > 0 || expenses.length > 0) && (
        <Card>
          <CardHeader>
            <h3 className="text-lg font-semibold text-gray-900">Cash Flow Analysis</h3>
          </CardHeader>
          <CardBody>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium text-gray-900 mb-3">Income Stability</h4>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Active Sources:</span>
                    <span className="font-medium">{incomes.filter(i => i.isActive).length}</span>
                  </div>
                  {incomes.length > 0 && (
                    <>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Primary Income:</span>
                        <span className="font-medium financial-number">
                          {formatCurrency(Math.max(...incomes.map(i => convertToMonthly(i.amount, i.frequency))))}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Income Diversification:</span>
                        <span className="font-medium">
                          {incomes.length > 1 ? 'Diversified' : 'Single Source'}
                        </span>
                      </div>
                    </>
                  )}
                </div>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-3">Expense Breakdown</h4>
                <div className="space-y-2">
                  {expenses.length > 0 && (
                    <>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Fixed Expenses:</span>
                        <span className="font-medium financial-number">
                          {formatCurrency(
                            expenses
                              .filter(e => e.isFixed)
                              .reduce((sum, e) => sum + convertToMonthly(e.amount, e.frequency), 0)
                          )}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Variable Expenses:</span>
                        <span className="font-medium financial-number">
                          {formatCurrency(
                            expenses
                              .filter(e => !e.isFixed)
                              .reduce((sum, e) => sum + convertToMonthly(e.amount, e.frequency), 0)
                          )}
                        </span>
                      </div>
                    </>
                  )}
                  <div className="flex justify-between">
                    <span className="text-gray-600">Savings Rate:</span>
                    <span className={`font-medium ${netCashFlow >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {totalMonthlyIncome > 0 ? Math.round((netCashFlow / totalMonthlyIncome) * 100) : 0}%
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </CardBody>
        </Card>
      )}
    </div>
  );
};