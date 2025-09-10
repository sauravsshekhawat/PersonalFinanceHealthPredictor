import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Card, CardBody } from '../components/ui/Card';
import { HealthScoreGauge } from '../components/ui/HealthScoreGauge';

export const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      {/* Navigation */}
      <nav className="bg-white/90 backdrop-blur-sm shadow-sm border-b fixed w-full z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <h1 className="text-2xl font-bold text-blue-600">FinanceAI</h1>
              </div>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-gray-600 hover:text-blue-600 transition-colors">Features</a>
              <a href="#how-it-works" className="text-gray-600 hover:text-blue-600 transition-colors">How It Works</a>
              <a href="#pricing" className="text-gray-600 hover:text-blue-600 transition-colors">Pricing</a>
              <Button variant="outline" size="sm">Sign In</Button>
              <Link to="/app">
                <Button variant="primary" size="sm">Get Started Free</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-20 pb-16 lg:pt-32 lg:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="animate-fade-in">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
                Take Control of Your{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                  Financial Future
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto mb-12 leading-relaxed">
                AI-powered insights, personalized recommendations, and debt optimization 
                strategies to improve your financial health score and achieve your goals faster.
              </p>
            </div>
            
            {/* Demo Health Score */}
            <div className="mb-12 animate-scale-in" style={{ animationDelay: '0.2s' }}>
              <HealthScoreGauge score={78} size="large" showLabel />
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up" style={{ animationDelay: '0.4s' }}>
              <Link to="/app">
                <Button variant="primary" size="lg" className="text-lg font-semibold px-8 py-4">
                  Get Your Free Score
                </Button>
              </Link>
              <Button variant="outline" size="lg" className="text-lg font-semibold px-8 py-4">
                Watch Demo
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Everything You Need for Financial Wellness
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our AI-powered platform provides comprehensive tools to analyze, optimize, and improve your financial health.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="hover:shadow-lg transition-shadow duration-300 animate-slide-up">
              <CardBody className="text-center p-8">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Smart Analytics</h3>
                <p className="text-gray-600 leading-relaxed">
                  AI-powered insights analyze your spending patterns and provide personalized recommendations for better financial health.
                </p>
              </CardBody>
            </Card>

            <Card className="hover:shadow-lg transition-shadow duration-300 animate-slide-up" style={{ animationDelay: '0.1s' }}>
              <CardBody className="text-center p-8">
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Debt Optimization</h3>
                <p className="text-gray-600 leading-relaxed">
                  Strategic debt payoff plans using advanced algorithms to minimize interest and maximize savings over time.
                </p>
              </CardBody>
            </Card>

            <Card className="hover:shadow-lg transition-shadow duration-300 animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <CardBody className="text-center p-8">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Predictive Insights</h3>
                <p className="text-gray-600 leading-relaxed">
                  Machine learning models predict your financial future and suggest actions to achieve your goals faster.
                </p>
              </CardBody>
            </Card>
          </div>
        </div>
      </section>

      {/* Dashboard Preview */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Your Financial Command Center
            </h2>
            <p className="text-xl text-gray-600">
              Everything you need to manage your finances in one beautiful, intuitive dashboard
            </p>
          </div>
          
          <Card className="p-8 animate-fade-in">
            <div className="grid md:grid-cols-4 gap-6 mb-8">
              <div className="metric-card bg-gradient-to-r from-blue-500 to-blue-600 text-white">
                <h3 className="text-sm font-medium opacity-90 mb-2">Total Balance</h3>
                <p className="text-2xl font-bold financial-number mb-1">$12,450</p>
                <p className="text-sm opacity-90">+2.5% this month</p>
              </div>
              
              <div className="metric-card bg-gradient-to-r from-green-500 to-green-600 text-white">
                <h3 className="text-sm font-medium opacity-90 mb-2">Monthly Savings</h3>
                <p className="text-2xl font-bold financial-number mb-1">$1,230</p>
                <p className="text-sm opacity-90">+15% vs target</p>
              </div>
              
              <div className="metric-card bg-gradient-to-r from-orange-500 to-orange-600 text-white">
                <h3 className="text-sm font-medium opacity-90 mb-2">Total Debt</h3>
                <p className="text-2xl font-bold financial-number mb-1">$8,750</p>
                <p className="text-sm opacity-90">-12% this quarter</p>
              </div>
              
              <div className="metric-card bg-gradient-to-r from-purple-500 to-purple-600 text-white">
                <h3 className="text-sm font-medium opacity-90 mb-2">Credit Score</h3>
                <p className="text-2xl font-bold financial-number mb-1">742</p>
                <p className="text-sm opacity-90">+8 points</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Spending Overview</h3>
                <div className="space-y-4">
                  {[
                    { category: 'Housing', amount: '$1,200', percentage: '40%', color: 'bg-blue-500' },
                    { category: 'Food', amount: '$450', percentage: '15%', color: 'bg-green-500' },
                    { category: 'Transportation', amount: '$350', percentage: '12%', color: 'bg-yellow-500' },
                    { category: 'Entertainment', amount: '$200', percentage: '7%', color: 'bg-purple-500' },
                  ].map((item, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center">
                        <div className={`w-4 h-4 rounded-full ${item.color} mr-3`}></div>
                        <span className="text-gray-700 font-medium">{item.category}</span>
                      </div>
                      <div className="flex items-center">
                        <span className="text-gray-900 font-semibold mr-3 financial-number">{item.amount}</span>
                        <span className="text-gray-500 text-sm">{item.percentage}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-6">AI Recommendations</h3>
                <div className="space-y-4">
                  <div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded-r-lg">
                    <p className="text-blue-800 font-semibold mb-1">Optimize your debt payments</p>
                    <p className="text-blue-700 text-sm">Save $240/month by switching to avalanche method</p>
                  </div>
                  <div className="bg-green-50 border-l-4 border-green-400 p-4 rounded-r-lg">
                    <p className="text-green-800 font-semibold mb-1">Investment opportunity</p>
                    <p className="text-green-700 text-sm">Consider increasing 401k contribution by 2%</p>
                  </div>
                  <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-r-lg">
                    <p className="text-yellow-800 font-semibold mb-1">Budget alert</p>
                    <p className="text-yellow-700 text-sm">You're 85% through your dining budget</p>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Transform Your Financial Future?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Join thousands of users who have improved their financial health with our AI-powered platform.
          </p>
          <Link to="/app">
            <Button variant="primary" size="lg" className="bg-white text-blue-600 hover:bg-gray-100 text-lg font-semibold px-10 py-4">
              Start Your Free Analysis
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-white mb-4">FinanceAI</h3>
            <p className="text-gray-400 mb-6">Your AI-powered path to financial wellness</p>
            <div className="flex justify-center space-x-8">
              <button className="hover:text-white transition-colors">Privacy</button>
              <button className="hover:text-white transition-colors">Terms</button>
              <button className="hover:text-white transition-colors">Support</button>
            </div>
            <div className="mt-8 pt-8 border-t border-gray-800">
              <p className="text-gray-500">&copy; 2024 FinanceAI. All rights reserved.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};