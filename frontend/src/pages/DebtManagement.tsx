import React, { useState } from 'react';
import { Card, CardHeader, CardBody } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { CurrencyInput } from '../components/forms/CurrencyInput';
import { PercentageInput } from '../components/forms/PercentageInput';
import { NumberInput } from '../components/forms/NumberInput';

interface CreditCard {
  id: string;
  name: string;
  balance: number;
  creditLimit: number;
  interestRate: number;
  minPayment: number;
  dueDate?: number;
}

interface Loan {
  id: string;
  name: string;
  type: 'MORTGAGE' | 'AUTO' | 'STUDENT' | 'PERSONAL' | 'CREDIT_LINE' | 'OTHER';
  balance: number;
  originalAmount: number;
  interestRate: number;
  monthlyPayment: number;
  remainingTerm?: number;
  dueDate?: number;
}

export const DebtManagement: React.FC = () => {
  const [creditCards, setCreditCards] = useState<CreditCard[]>([]);

  const [loans, setLoans] = useState<Loan[]>([]);

  const [newCreditCard, setNewCreditCard] = useState<Partial<CreditCard>>({
    name: '',
    balance: 0,
    creditLimit: 0,
    interestRate: 0,
    minPayment: 0,
    dueDate: undefined
  });

  const [newLoan, setNewLoan] = useState<Partial<Loan>>({
    name: '',
    type: 'PERSONAL',
    balance: 0,
    originalAmount: 0,
    interestRate: 0,
    monthlyPayment: 0,
    remainingTerm: undefined,
    dueDate: undefined
  });

  const [showAddCreditCard, setShowAddCreditCard] = useState(false);
  const [showAddLoan, setShowAddLoan] = useState(false);
  const [creditScore, setCreditScore] = useState(0);

  const loanTypes = [
    { value: 'MORTGAGE', label: 'Mortgage' },
    { value: 'AUTO', label: 'Auto Loan' },
    { value: 'STUDENT', label: 'Student Loan' },
    { value: 'PERSONAL', label: 'Personal Loan' },
    { value: 'CREDIT_LINE', label: 'Credit Line' },
    { value: 'OTHER', label: 'Other' }
  ];

  const addCreditCard = () => {
    if (newCreditCard.name && newCreditCard.balance !== undefined && newCreditCard.creditLimit && newCreditCard.interestRate && newCreditCard.minPayment) {
      const card: CreditCard = {
        id: Date.now().toString(),
        name: newCreditCard.name!,
        balance: newCreditCard.balance,
        creditLimit: newCreditCard.creditLimit,
        interestRate: newCreditCard.interestRate,
        minPayment: newCreditCard.minPayment,
        dueDate: newCreditCard.dueDate
      };
      setCreditCards([...creditCards, card]);
      setNewCreditCard({ name: '', balance: 0, creditLimit: 0, interestRate: 0, minPayment: 0, dueDate: undefined });
      setShowAddCreditCard(false);
    }
  };

  const addLoan = () => {
    if (newLoan.name && newLoan.balance && newLoan.originalAmount && newLoan.interestRate && newLoan.monthlyPayment) {
      const loan: Loan = {
        id: Date.now().toString(),
        name: newLoan.name!,
        type: newLoan.type || 'PERSONAL',
        balance: newLoan.balance,
        originalAmount: newLoan.originalAmount,
        interestRate: newLoan.interestRate,
        monthlyPayment: newLoan.monthlyPayment,
        remainingTerm: newLoan.remainingTerm,
        dueDate: newLoan.dueDate
      };
      setLoans([...loans, loan]);
      setNewLoan({ name: '', type: 'PERSONAL', balance: 0, originalAmount: 0, interestRate: 0, monthlyPayment: 0, remainingTerm: undefined, dueDate: undefined });
      setShowAddLoan(false);
    }
  };

  const removeCreditCard = (id: string) => {
    setCreditCards(creditCards.filter(card => card.id !== id));
  };

  const removeLoan = (id: string) => {
    setLoans(loans.filter(loan => loan.id !== id));
  };

  const totalCreditCardDebt = creditCards.reduce((sum, card) => sum + card.balance, 0);
  const totalLoanDebt = loans.reduce((sum, loan) => sum + loan.balance, 0);
  const totalDebt = totalCreditCardDebt + totalLoanDebt;
  const totalCreditLimit = creditCards.reduce((sum, card) => sum + card.creditLimit, 0);
  const creditUtilization = totalCreditLimit > 0 ? (totalCreditCardDebt / totalCreditLimit) * 100 : 0;
  const totalMinPayments = creditCards.reduce((sum, card) => sum + card.minPayment, 0) + 
                           loans.reduce((sum, loan) => sum + loan.monthlyPayment, 0);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  const getUtilizationColor = (utilization: number) => {
    if (utilization <= 10) return 'text-green-600';
    if (utilization <= 30) return 'text-yellow-600';
    return 'text-red-600';
  };

  const calculatePayoffTime = (balance: number, payment: number, rate: number) => {
    if (payment <= (balance * rate / 100 / 12)) return 'Never (payment too low)';
    const monthlyRate = rate / 100 / 12;
    const months = Math.ceil(-Math.log(1 - (balance * monthlyRate) / payment) / Math.log(1 + monthlyRate));
    const years = Math.floor(months / 12);
    const remainingMonths = months % 12;
    
    if (years > 0) {
      return `${years}y ${remainingMonths}m`;
    }
    return `${months} months`;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Debt Management</h1>
        <p className="text-gray-600 mt-2">Track and optimize your credit cards, loans, and overall debt strategy</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardBody className="text-center">
            <h3 className="text-sm font-medium text-gray-500 mb-2">Total Debt</h3>
            <p className="text-2xl font-bold text-red-600 financial-number">{formatCurrency(totalDebt)}</p>
            <p className="text-sm text-gray-500">{creditCards.length + loans.length} accounts</p>
          </CardBody>
        </Card>
        <Card>
          <CardBody className="text-center">
            <h3 className="text-sm font-medium text-gray-500 mb-2">Credit Utilization</h3>
            <p className={`text-2xl font-bold financial-number ${getUtilizationColor(creditUtilization)}`}>
              {creditUtilization.toFixed(1)}%
            </p>
            <p className="text-sm text-gray-500">{formatCurrency(totalCreditCardDebt)} / {formatCurrency(totalCreditLimit)}</p>
          </CardBody>
        </Card>
        <Card>
          <CardBody className="text-center">
            <h3 className="text-sm font-medium text-gray-500 mb-2">Monthly Payments</h3>
            <p className="text-2xl font-bold text-orange-600 financial-number">{formatCurrency(totalMinPayments)}</p>
            <p className="text-sm text-gray-500">Minimum required</p>
          </CardBody>
        </Card>
        <Card>
          <CardBody className="text-center">
            <h3 className="text-sm font-medium text-gray-500 mb-2">Credit Score</h3>
            <div className="mb-2">
              <NumberInput
                value={creditScore}
                onChange={setCreditScore}
                min={300}
                max={850}
                className="w-20 mx-auto"
              />
            </div>
            <p className="text-sm text-gray-500">Update to track changes</p>
          </CardBody>
        </Card>
      </div>

      {/* Credit Cards Section */}
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-semibold text-gray-900">Credit Cards</h3>
            <Button
              variant="primary"
              size="sm"
              onClick={() => setShowAddCreditCard(true)}
            >
              Add Credit Card
            </Button>
          </div>
        </CardHeader>
        <CardBody>
          {showAddCreditCard && (
            <div className="mb-6 p-4 bg-gray-50 rounded-lg border">
              <h4 className="font-medium text-gray-900 mb-4">Add New Credit Card</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="form-label">Card Name</label>
                  <input
                    type="text"
                    value={newCreditCard.name || ''}
                    onChange={(e) => setNewCreditCard({ ...newCreditCard, name: e.target.value })}
                    placeholder="e.g., Chase Sapphire"
                    className="form-input"
                  />
                </div>
                <CurrencyInput
                  value={newCreditCard.balance || 0}
                  onChange={(balance) => setNewCreditCard({ ...newCreditCard, balance })}
                  label="Current Balance"
                  placeholder="0.00"
                />
                <CurrencyInput
                  value={newCreditCard.creditLimit || 0}
                  onChange={(creditLimit) => setNewCreditCard({ ...newCreditCard, creditLimit })}
                  label="Credit Limit"
                  placeholder="0.00"
                />
                <PercentageInput
                  value={newCreditCard.interestRate || 0}
                  onChange={(interestRate) => setNewCreditCard({ ...newCreditCard, interestRate })}
                  label="Interest Rate (APR)"
                  placeholder="0.00"
                  max={50}
                />
                <CurrencyInput
                  value={newCreditCard.minPayment || 0}
                  onChange={(minPayment) => setNewCreditCard({ ...newCreditCard, minPayment })}
                  label="Minimum Payment"
                  placeholder="0.00"
                />
                <NumberInput
                  value={newCreditCard.dueDate || 0}
                  onChange={(dueDate) => setNewCreditCard({ ...newCreditCard, dueDate })}
                  label="Due Date (Day of Month)"
                  placeholder="1-31"
                  min={1}
                  max={31}
                />
              </div>
              <div className="flex gap-3 mt-4">
                <Button variant="primary" onClick={addCreditCard}>Add Card</Button>
                <Button variant="outline" onClick={() => setShowAddCreditCard(false)}>Cancel</Button>
              </div>
            </div>
          )}

          <div className="space-y-4">
            {creditCards.map((card) => (
              <div key={card.id} className="border rounded-lg p-4 bg-white">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h4 className="font-medium text-gray-900">{card.name}</h4>
                    <p className="text-sm text-gray-600">
                      Due: {card.dueDate ? `${card.dueDate}th of each month` : 'Not set'}
                    </p>
                  </div>
                  <button
                    onClick={() => removeCreditCard(card.id)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-3">
                  <div>
                    <p className="text-xs text-gray-500">Balance</p>
                    <p className="font-semibold text-red-600 financial-number">{formatCurrency(card.balance)}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Credit Limit</p>
                    <p className="font-semibold text-gray-900 financial-number">{formatCurrency(card.creditLimit)}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">APR</p>
                    <p className="font-semibold text-gray-900">{card.interestRate}%</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Min Payment</p>
                    <p className="font-semibold text-orange-600 financial-number">{formatCurrency(card.minPayment)}</p>
                  </div>
                </div>

                {/* Utilization Bar */}
                <div className="mb-2">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">Utilization</span>
                    <span className={`font-medium ${getUtilizationColor((card.balance / card.creditLimit) * 100)}`}>
                      {((card.balance / card.creditLimit) * 100).toFixed(1)}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${
                        (card.balance / card.creditLimit) * 100 <= 10 ? 'bg-green-500' :
                        (card.balance / card.creditLimit) * 100 <= 30 ? 'bg-yellow-500' : 'bg-red-500'
                      }`}
                      style={{ width: `${Math.min((card.balance / card.creditLimit) * 100, 100)}%` }}
                    />
                  </div>
                </div>

                <div className="text-sm text-gray-600">
                  <span className="font-medium">Payoff time with minimum payment: </span>
                  {calculatePayoffTime(card.balance, card.minPayment, card.interestRate)}
                </div>
              </div>
            ))}
          </div>
        </CardBody>
      </Card>

      {/* Loans Section */}
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-semibold text-gray-900">Loans</h3>
            <Button
              variant="primary"
              size="sm"
              onClick={() => setShowAddLoan(true)}
            >
              Add Loan
            </Button>
          </div>
        </CardHeader>
        <CardBody>
          {showAddLoan && (
            <div className="mb-6 p-4 bg-gray-50 rounded-lg border">
              <h4 className="font-medium text-gray-900 mb-4">Add New Loan</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="form-label">Loan Name</label>
                  <input
                    type="text"
                    value={newLoan.name || ''}
                    onChange={(e) => setNewLoan({ ...newLoan, name: e.target.value })}
                    placeholder="e.g., Auto Loan - Honda Civic"
                    className="form-input"
                  />
                </div>
                <div>
                  <label className="form-label">Loan Type</label>
                  <select
                    value={newLoan.type || 'PERSONAL'}
                    onChange={(e) => setNewLoan({ ...newLoan, type: e.target.value as any })}
                    className="form-input"
                  >
                    {loanTypes.map((type) => (
                      <option key={type.value} value={type.value}>
                        {type.label}
                      </option>
                    ))}
                  </select>
                </div>
                <CurrencyInput
                  value={newLoan.balance || 0}
                  onChange={(balance) => setNewLoan({ ...newLoan, balance })}
                  label="Current Balance"
                  placeholder="0.00"
                />
                <CurrencyInput
                  value={newLoan.originalAmount || 0}
                  onChange={(originalAmount) => setNewLoan({ ...newLoan, originalAmount })}
                  label="Original Amount"
                  placeholder="0.00"
                />
                <PercentageInput
                  value={newLoan.interestRate || 0}
                  onChange={(interestRate) => setNewLoan({ ...newLoan, interestRate })}
                  label="Interest Rate"
                  placeholder="0.00"
                  max={30}
                />
                <CurrencyInput
                  value={newLoan.monthlyPayment || 0}
                  onChange={(monthlyPayment) => setNewLoan({ ...newLoan, monthlyPayment })}
                  label="Monthly Payment"
                  placeholder="0.00"
                />
                <NumberInput
                  value={newLoan.remainingTerm || 0}
                  onChange={(remainingTerm) => setNewLoan({ ...newLoan, remainingTerm })}
                  label="Remaining Term (Months)"
                  placeholder="36"
                  min={1}
                  max={480}
                />
                <NumberInput
                  value={newLoan.dueDate || 0}
                  onChange={(dueDate) => setNewLoan({ ...newLoan, dueDate })}
                  label="Due Date (Day of Month)"
                  placeholder="1-31"
                  min={1}
                  max={31}
                />
              </div>
              <div className="flex gap-3 mt-4">
                <Button variant="primary" onClick={addLoan}>Add Loan</Button>
                <Button variant="outline" onClick={() => setShowAddLoan(false)}>Cancel</Button>
              </div>
            </div>
          )}

          <div className="space-y-4">
            {loans.map((loan) => (
              <div key={loan.id} className="border rounded-lg p-4 bg-white">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h4 className="font-medium text-gray-900">{loan.name}</h4>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs">
                        {loanTypes.find(t => t.value === loan.type)?.label}
                      </span>
                      {loan.dueDate && (
                        <span>Due: {loan.dueDate}th of each month</span>
                      )}
                    </div>
                  </div>
                  <button
                    onClick={() => removeLoan(loan.id)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-3">
                  <div>
                    <p className="text-xs text-gray-500">Current Balance</p>
                    <p className="font-semibold text-red-600 financial-number">{formatCurrency(loan.balance)}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Original Amount</p>
                    <p className="font-semibold text-gray-900 financial-number">{formatCurrency(loan.originalAmount)}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Interest Rate</p>
                    <p className="font-semibold text-gray-900">{loan.interestRate}%</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Monthly Payment</p>
                    <p className="font-semibold text-orange-600 financial-number">{formatCurrency(loan.monthlyPayment)}</p>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="mb-2">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">Progress</span>
                    <span className="font-medium text-green-600">
                      {(((loan.originalAmount - loan.balance) / loan.originalAmount) * 100).toFixed(1)}% paid off
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-green-500 h-2 rounded-full"
                      style={{ width: `${((loan.originalAmount - loan.balance) / loan.originalAmount) * 100}%` }}
                    />
                  </div>
                </div>

                <div className="text-sm text-gray-600">
                  {loan.remainingTerm && (
                    <span className="mr-4">
                      <span className="font-medium">Remaining: </span>
                      {Math.floor(loan.remainingTerm / 12)}y {loan.remainingTerm % 12}m
                    </span>
                  )}
                  <span className="font-medium">Payoff time: </span>
                  {calculatePayoffTime(loan.balance, loan.monthlyPayment, loan.interestRate)}
                </div>
              </div>
            ))}
          </div>
        </CardBody>
      </Card>

      {/* Debt Summary & Analysis */}
      <Card>
        <CardHeader>
          <h3 className="text-lg font-semibold text-gray-900">Debt Analysis</h3>
        </CardHeader>
        <CardBody>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-medium text-gray-900 mb-3">Credit Health</h4>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Credit Available:</span>
                  <span className="font-medium financial-number">{formatCurrency(totalCreditLimit)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Credit Used:</span>
                  <span className="font-medium financial-number">{formatCurrency(totalCreditCardDebt)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Overall Utilization:</span>
                  <span className={`font-medium ${getUtilizationColor(creditUtilization)}`}>
                    {creditUtilization.toFixed(1)}%
                  </span>
                </div>
                <div className="pt-2 border-t">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Credit Score Impact:</span>
                    <span className={`font-medium ${
                      creditUtilization <= 10 ? 'text-green-600' :
                      creditUtilization <= 30 ? 'text-yellow-600' : 'text-red-600'
                    }`}>
                      {creditUtilization <= 10 ? 'Excellent' :
                       creditUtilization <= 30 ? 'Good' : 'Poor'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <h4 className="font-medium text-gray-900 mb-3">Payment Strategy</h4>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Monthly Minimum:</span>
                  <span className="font-medium financial-number">{formatCurrency(totalMinPayments)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Highest Interest Rate:</span>
                  <span className="font-medium text-red-600">
                    {Math.max(
                      ...creditCards.map(c => c.interestRate),
                      ...loans.map(l => l.interestRate)
                    ).toFixed(2)}%
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Average Interest Rate:</span>
                  <span className="font-medium">
                    {(
                      (creditCards.reduce((sum, c) => sum + c.interestRate * c.balance, 0) +
                       loans.reduce((sum, l) => sum + l.interestRate * l.balance, 0)) /
                      totalDebt
                    ).toFixed(2)}%
                  </span>
                </div>
                <div className="pt-2 border-t">
                  <div className="text-sm text-gray-600">
                    <strong>Recommendation:</strong> Focus on paying down the highest interest rate debt first (avalanche method) to minimize interest charges.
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