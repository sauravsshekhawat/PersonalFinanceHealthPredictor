# Personal Finance Health Predictor & Debt Optimizer

An AI-powered financial wellness platform that provides personalized financial advice, debt optimization strategies, and financial health predictions.

## 🚀 Features

- **Financial Health Score**: AI-powered composite score (0-100) based on multiple financial metrics
- **Debt Optimization**: Advanced algorithms for debt payoff strategies (Avalanche, Snowball, Hybrid)
- **Predictive Analytics**: ML models to predict financial distress risk and time-to-trouble
- **Interactive Dashboard**: Real-time visualization of financial metrics and trends
- **Personalized Recommendations**: AI-driven advice for savings, debt management, and financial goals

## 🏗️ Architecture

This is a monorepo containing:

- **Frontend**: React.js with TypeScript and Tailwind CSS
- **Backend**: Node.js with Express.js and TypeScript
- **Database**: PostgreSQL with Prisma ORM
- **ML Service**: Python with scikit-learn for predictive models
- **Shared**: Common types and utilities

## 🛠️ Quick Start

### Prerequisites
- Node.js 18+ 
- PostgreSQL 14+
- Python 3.9+
- npm or yarn

### Installation

1. **Clone and install dependencies**
   ```bash
   npm install
   ```

2. **Set up environment variables**
   ```bash
   cp backend/.env.example backend/.env
   # Configure your database URL and JWT secret
   ```

3. **Set up the database**
   ```bash
   npm run db:push
   ```

4. **Start development servers**
   ```bash
   npm run dev
   ```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:8000
- Database Studio: http://localhost:5555 (run `npm run db:studio`)

## 📊 Project Structure

```
personal-finance-ai/
├── frontend/           # React TypeScript app
│   ├── src/
│   │   ├── components/ # Reusable UI components
│   │   ├── pages/      # Page components
│   │   ├── hooks/      # Custom React hooks
│   │   ├── services/   # API service layer
│   │   └── types/      # TypeScript type definitions
├── backend/           # Node.js Express API
│   ├── src/
│   │   ├── routes/     # API route handlers
│   │   ├── middleware/ # Express middleware
│   │   ├── services/   # Business logic services
│   │   ├── models/     # Database models
│   │   └── utils/      # Utility functions
├── ml-service/        # Python ML models
│   ├── models/         # ML model definitions
│   ├── data/           # Data processing utilities
│   └── api/            # Flask API for ML predictions
├── shared/           # Shared TypeScript types
├── database/         # Database schemas and migrations
└── docs/            # Documentation
```

## 🧮 Financial Health Metrics

The platform calculates several key financial health indicators:

- **Debt-to-Income Ratio**: Total monthly debt payments / Monthly income
- **Emergency Fund Ratio**: Emergency savings / Monthly expenses
- **Credit Utilization**: Used credit / Total credit limit
- **Savings Rate**: (Income - Expenses) / Income
- **Debt Service Ratio**: Total debt payments / Monthly income

## 🔮 Machine Learning Models

### Financial Health Score
Composite score using weighted financial metrics with the following components:
- Debt-to-income ratio (25%)
- Emergency fund coverage (20%)
- Credit utilization (20%)
- Savings rate (15%)
- Credit score (20%)

### Distress Risk Classification
Binary classifier predicting likelihood of financial distress using:
- Historical spending patterns
- Debt growth trends
- Income stability
- Emergency fund depletion rate

### Time-to-Trouble Prediction
Regression model estimating months until potential financial difficulty based on:
- Current financial trajectory
- Spending vs. income trends
- Debt accumulation rate

## 🔒 Security Features

- JWT-based authentication
- Password hashing with bcrypt
- Rate limiting on API endpoints
- Input validation and sanitization
- CORS configuration
- SQL injection prevention via Prisma ORM

## 📈 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile

### Financial Data
- `POST /api/financial/profile` - Create/update financial profile
- `GET /api/financial/profile` - Get financial data
- `POST /api/financial/calculate` - Calculate health score

### Predictions & Recommendations
- `GET /api/predictions/health-score` - Get financial health score
- `GET /api/predictions/distress-risk` - Get distress risk assessment
- `GET /api/recommendations/debt-strategy` - Get debt optimization strategy
- `GET /api/recommendations/savings-plan` - Get savings recommendations

## 🧪 Testing

Run tests for all services:
```bash
npm test
```

Or run tests for individual services:
```bash
npm run test:frontend
npm run test:backend
```

## 📦 Deployment

The application is containerized with Docker:

```bash
docker-compose up --build
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support, please open an issue on GitHub or contact the development team.# PersonalFinanceHealthPredictor
