import React, { useState, useEffect } from 'react';
import { Card, CardHeader, CardBody } from '../components/ui/Card';
import { HealthScoreGauge } from '../components/ui/HealthScoreGauge';
import { apiService } from '../services/api';

export const Dashboard: React.FC = () => {
  const [healthScore, setHealthScore] = useState(0);
  const [metrics, setMetrics] = useState({
    totalBalance: 0,
    monthlyIncome: 0,
    monthlyExpenses: 0,
    totalDebt: 0,
    creditScore: null as number | null,
    emergencyFund: 0,
    savingsRate: 0,
  });
  const [recommendations, setRecommendations] = useState<any[]>([]);
  const [recentActivity, setRecentActivity] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDashboardData = async () => {
      try {
        setLoading(true);
        
        // Load financial profile
        const profileResult = await apiService.getFinancialProfile();
        if (profileResult.profile) {
          const profile = profileResult.profile;
          setMetrics({
            totalBalance: profile.emergencyFund || 0,
            monthlyIncome: profile.monthlyIncome || 0,
            monthlyExpenses: profile.monthlyExpenses || 0,
            totalDebt: profile.totalDebt || 0,
            creditScore: profile.creditScore,
            emergencyFund: profile.emergencyFund || 0,
            savingsRate: profile.monthlyIncome > 0 ? 
              ((profile.monthlyIncome - profile.monthlyExpenses) / profile.monthlyIncome) : 0,
          });
        }

        // Load health score
        try {
          const healthResult = await apiService.getHealthScore();
          setHealthScore(healthResult.healthScore || 0);
        } catch (error) {
          console.log('Health score not available yet');
        }

        // Load recommendations
        try {
          const recResult = await apiService.getRecommendations();
          setRecommendations(recResult.recommendations || []);
        } catch (error) {
          console.log('Recommendations not available yet');
        }

      } catch (error) {
        console.error('Error loading dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadDashboardData();
  }, []);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(Math.abs(amount));
  };

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div>
          <div className="h-8 bg-gray-200 rounded w-48 mb-2"></div>
          <div className="h-4 bg-gray-200 rounded w-96"></div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="h-64 bg-gray-200 rounded-lg"></div>
          <div className="lg:col-span-2">
            <div className="grid grid-cols-2 gap-4">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="h-32 bg-gray-200 rounded-lg"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-2">Welcome back! Here's your financial overview.</p>
      </div>

      {/* Health Score */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1">
          <CardBody className="text-center py-8">
            <HealthScoreGauge score={healthScore} size="large" showLabel />
          </CardBody>
        </Card>

        {/* Quick Stats */}
        <div className="lg:col-span-2">
          <div className="grid grid-cols-2 gap-4">
            <Card>
              <CardBody className="text-center">
                <h3 className="text-sm font-medium text-gray-500 mb-2">Net Worth</h3>
                <p className="text-2xl font-bold text-gray-900 financial-number">
                  {formatCurrency(metrics.totalBalance - metrics.totalDebt)}
                </p>
                <p className="text-sm text-gray-500">Add financial data to see trends</p>
              </CardBody>
            </Card>
            <Card>
              <CardBody className="text-center">
                <h3 className="text-sm font-medium text-gray-500 mb-2">Monthly Cash Flow</h3>
                <p className="text-2xl font-bold text-gray-900 financial-number">
                  {formatCurrency(metrics.monthlyIncome - metrics.monthlyExpenses)}
                </p>
                <p className="text-sm text-gray-500">Income - Expenses</p>
              </CardBody>
            </Card>
            <Card>
              <CardBody className="text-center">
                <h3 className="text-sm font-medium text-gray-500 mb-2">Savings Rate</h3>
                <p className="text-2xl font-bold text-gray-900 financial-number">
                  {Math.round(metrics.savingsRate * 100)}%
                </p>
                <p className="text-sm text-gray-500">Based on income and expenses</p>
              </CardBody>
            </Card>
            <Card>
              <CardBody className="text-center">
                <h3 className="text-sm font-medium text-gray-500 mb-2">Credit Score</h3>
                <p className="text-2xl font-bold text-gray-400 financial-number">
                  {metrics.creditScore || '---'}
                </p>
                <p className="text-sm text-gray-500">Add credit score in debt management</p>
              </CardBody>
            </Card>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Financial Overview */}
        <Card>
          <CardHeader>
            <h3 className="text-lg font-semibold text-gray-900">Financial Overview</h3>
          </CardHeader>
          <CardBody>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Monthly Income</span>
                <span className="font-semibold text-green-600 financial-number">
                  {formatCurrency(metrics.monthlyIncome)}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Monthly Expenses</span>
                <span className="font-semibold text-red-600 financial-number">
                  -{formatCurrency(metrics.monthlyExpenses)}
                </span>
              </div>
              <div className="border-t pt-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Net Cash Flow</span>
                  <span className="font-bold text-blue-600 financial-number">
                    {formatCurrency(metrics.monthlyIncome - metrics.monthlyExpenses)}
                  </span>
                </div>
              </div>
              <div className="border-t pt-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Total Debt</span>
                  <span className="font-semibold text-orange-600 financial-number">
                    {formatCurrency(metrics.totalDebt)}
                  </span>
                </div>
                <div className="flex justify-between items-center mt-2">
                  <span className="text-gray-600">Emergency Fund</span>
                  <span className="font-semibold text-green-600 financial-number">
                    {formatCurrency(metrics.emergencyFund)}
                  </span>
                </div>
              </div>
            </div>
          </CardBody>
        </Card>

        {/* AI Recommendations */}
        <Card>
          <CardHeader>
            <h3 className="text-lg font-semibold text-gray-900">AI Recommendations</h3>
          </CardHeader>
          <CardBody>
            {recommendations.length > 0 ? (
              <div className="space-y-4">
                {recommendations.map((rec, index) => (
                  <div key={index} className={`border-l-4 p-4 rounded-r-lg ${rec.color}`}>
                    <p className="font-semibold mb-1">{rec.title}</p>
                    <p className="text-sm opacity-90">{rec.description}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
                <p className="text-gray-600 mt-4">Add your financial information to receive personalized AI recommendations</p>
                <p className="text-gray-500 text-sm mt-2">Start with Income & Expenses, then add your debts and savings goals</p>
              </div>
            )}
          </CardBody>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <h3 className="text-lg font-semibold text-gray-900">Recent Activity</h3>
        </CardHeader>
        <CardBody>
          {recentActivity.length > 0 ? (
            <div className="space-y-3">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-center justify-between py-2">
                  <div className="flex items-center">
                    <div className={`w-2 h-2 rounded-full mr-3 ${
                      activity.type === 'income' ? 'bg-green-500' :
                      activity.type === 'expense' ? 'bg-red-500' : 'bg-blue-500'
                    }`}></div>
                    <div>
                      <p className="text-gray-900 font-medium">{activity.description}</p>
                      <p className="text-gray-500 text-sm">{activity.date}</p>
                    </div>
                  </div>
                  <span className={`font-semibold financial-number ${
                    activity.amount > 0 ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {activity.amount > 0 ? '+' : ''}{formatCurrency(activity.amount)}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
              </svg>
              <p className="text-gray-600 mt-4">No recent activity</p>
              <p className="text-gray-500 text-sm mt-2">Activity will appear here as you add income, expenses, and debt payments</p>
            </div>
          )}
        </CardBody>
      </Card>
    </div>
  );
};