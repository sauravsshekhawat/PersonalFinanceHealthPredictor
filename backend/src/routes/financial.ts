import { Router } from 'express';
import prisma from '../utils/database';
import { authenticateToken, AuthRequest } from '../utils/auth';

const router: Router = Router();

// Get financial profile with all related data
router.get('/profile', authenticateToken, async (req: AuthRequest, res): Promise<any> => {
  try {
    if (!req.userId) {
      return res.status(401).json({ error: 'User ID not found' });
    }

    const profile = await prisma.financialProfile.findUnique({
      where: { userId: req.userId },
      include: {
        incomes: true,
        expenses: true,
        creditCards: true,
        loans: true
      }
    });

    if (!profile) {
      return res.status(404).json({ error: 'Financial profile not found' });
    }

    res.json({ profile });
  } catch (error) {
    console.error('Error fetching financial profile:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Create or update financial profile
router.post('/profile', authenticateToken, async (req: AuthRequest, res): Promise<any> => {
  try {
    if (!req.userId) {
      return res.status(401).json({ error: 'User ID not found' });
    }

    const {
      monthlyIncome,
      monthlyExpenses,
      totalDebt,
      emergencyFund,
      creditScore,
      savingsGoal,
      retirementSavings
    } = req.body;

    const profile = await prisma.financialProfile.upsert({
      where: { userId: req.userId },
      update: {
        monthlyIncome,
        monthlyExpenses,
        totalDebt,
        emergencyFund,
        creditScore,
        savingsGoal,
        retirementSavings
      },
      create: {
        userId: req.userId,
        monthlyIncome,
        monthlyExpenses,
        totalDebt,
        emergencyFund,
        creditScore,
        savingsGoal,
        retirementSavings
      }
    });

    res.json({ profile });
  } catch (error) {
    console.error('Error creating/updating financial profile:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Income endpoints
router.get('/incomes', authenticateToken, async (req: AuthRequest, res): Promise<any> => {
  try {
    if (!req.userId) {
      return res.status(401).json({ error: 'User ID not found' });
    }

    const profile = await prisma.financialProfile.findUnique({
      where: { userId: req.userId },
      include: { incomes: true }
    });

    if (!profile) {
      return res.status(404).json({ error: 'Financial profile not found' });
    }

    res.json({ incomes: profile.incomes });
  } catch (error) {
    console.error('Error fetching incomes:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.post('/incomes', authenticateToken, async (req: AuthRequest, res): Promise<any> => {
  try {
    if (!req.userId) {
      return res.status(401).json({ error: 'User ID not found' });
    }

    const { source, amount, frequency, isActive, description } = req.body;

    // Get or create financial profile
    let profile = await prisma.financialProfile.findUnique({
      where: { userId: req.userId }
    });

    if (!profile) {
      profile = await prisma.financialProfile.create({
        data: {
          userId: req.userId,
          monthlyIncome: 0,
          monthlyExpenses: 0
        }
      });
    }

    const income = await prisma.income.create({
      data: {
        profileId: profile.id,
        source,
        amount,
        frequency,
        isActive,
        description
      }
    });

    res.status(201).json({ income });
  } catch (error) {
    console.error('Error creating income:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.delete('/incomes/:id', authenticateToken, async (req: AuthRequest, res): Promise<any> => {
  try {
    if (!req.userId) {
      return res.status(401).json({ error: 'User ID not found' });
    }

    const { id } = req.params;
    if (!id) {
      return res.status(400).json({ error: 'Income ID is required' });
    }

    // Verify the income belongs to the user
    const income = await prisma.income.findFirst({
      where: {
        id,
        profile: { userId: req.userId }
      }
    });

    if (!income) {
      return res.status(404).json({ error: 'Income not found' });
    }

    await prisma.income.delete({
      where: { id }
    });

    res.json({ message: 'Income deleted successfully' });
  } catch (error) {
    console.error('Error deleting income:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Expense endpoints
router.get('/expenses', authenticateToken, async (req: AuthRequest, res): Promise<any> => {
  try {
    if (!req.userId) {
      return res.status(401).json({ error: 'User ID not found' });
    }

    const profile = await prisma.financialProfile.findUnique({
      where: { userId: req.userId },
      include: { expenses: true }
    });

    if (!profile) {
      return res.status(404).json({ error: 'Financial profile not found' });
    }

    res.json({ expenses: profile.expenses });
  } catch (error) {
    console.error('Error fetching expenses:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.post('/expenses', authenticateToken, async (req: AuthRequest, res): Promise<any> => {
  try {
    if (!req.userId) {
      return res.status(401).json({ error: 'User ID not found' });
    }

    const { category, amount, frequency, description, isFixed } = req.body;

    // Get or create financial profile
    let profile = await prisma.financialProfile.findUnique({
      where: { userId: req.userId }
    });

    if (!profile) {
      profile = await prisma.financialProfile.create({
        data: {
          userId: req.userId,
          monthlyIncome: 0,
          monthlyExpenses: 0
        }
      });
    }

    const expense = await prisma.expense.create({
      data: {
        profileId: profile.id,
        category,
        amount,
        frequency,
        description,
        isFixed
      }
    });

    res.status(201).json({ expense });
  } catch (error) {
    console.error('Error creating expense:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.delete('/expenses/:id', authenticateToken, async (req: AuthRequest, res): Promise<any> => {
  try {
    if (!req.userId) {
      return res.status(401).json({ error: 'User ID not found' });
    }

    const { id } = req.params;
    if (!id) {
      return res.status(400).json({ error: 'Expense ID is required' });
    }

    // Verify the expense belongs to the user
    const expense = await prisma.expense.findFirst({
      where: {
        id,
        profile: { userId: req.userId }
      }
    });

    if (!expense) {
      return res.status(404).json({ error: 'Expense not found' });
    }

    await prisma.expense.delete({
      where: { id }
    });

    res.json({ message: 'Expense deleted successfully' });
  } catch (error) {
    console.error('Error deleting expense:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Credit Card endpoints
router.get('/credit-cards', authenticateToken, async (req: AuthRequest, res): Promise<any> => {
  try {
    if (!req.userId) {
      return res.status(401).json({ error: 'User ID not found' });
    }

    const profile = await prisma.financialProfile.findUnique({
      where: { userId: req.userId },
      include: { creditCards: true }
    });

    if (!profile) {
      return res.status(404).json({ error: 'Financial profile not found' });
    }

    res.json({ creditCards: profile.creditCards });
  } catch (error) {
    console.error('Error fetching credit cards:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.post('/credit-cards', authenticateToken, async (req: AuthRequest, res): Promise<any> => {
  try {
    if (!req.userId) {
      return res.status(401).json({ error: 'User ID not found' });
    }

    const { name, balance, creditLimit, interestRate, minPayment, dueDate } = req.body;

    // Get or create financial profile
    let profile = await prisma.financialProfile.findUnique({
      where: { userId: req.userId }
    });

    if (!profile) {
      profile = await prisma.financialProfile.create({
        data: {
          userId: req.userId,
          monthlyIncome: 0,
          monthlyExpenses: 0
        }
      });
    }

    const creditCard = await prisma.creditCard.create({
      data: {
        profileId: profile.id,
        name,
        balance,
        creditLimit,
        interestRate,
        minPayment,
        dueDate
      }
    });

    res.status(201).json({ creditCard });
  } catch (error) {
    console.error('Error creating credit card:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.delete('/credit-cards/:id', authenticateToken, async (req: AuthRequest, res): Promise<any> => {
  try {
    if (!req.userId) {
      return res.status(401).json({ error: 'User ID not found' });
    }

    const { id } = req.params;
    if (!id) {
      return res.status(400).json({ error: 'Credit card ID is required' });
    }

    // Verify the credit card belongs to the user
    const creditCard = await prisma.creditCard.findFirst({
      where: {
        id,
        profile: { userId: req.userId }
      }
    });

    if (!creditCard) {
      return res.status(404).json({ error: 'Credit card not found' });
    }

    await prisma.creditCard.delete({
      where: { id }
    });

    res.json({ message: 'Credit card deleted successfully' });
  } catch (error) {
    console.error('Error deleting credit card:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Loan endpoints
router.get('/loans', authenticateToken, async (req: AuthRequest, res): Promise<any> => {
  try {
    if (!req.userId) {
      return res.status(401).json({ error: 'User ID not found' });
    }

    const profile = await prisma.financialProfile.findUnique({
      where: { userId: req.userId },
      include: { loans: true }
    });

    if (!profile) {
      return res.status(404).json({ error: 'Financial profile not found' });
    }

    res.json({ loans: profile.loans });
  } catch (error) {
    console.error('Error fetching loans:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.post('/loans', authenticateToken, async (req: AuthRequest, res): Promise<any> => {
  try {
    if (!req.userId) {
      return res.status(401).json({ error: 'User ID not found' });
    }

    const { name, type, balance, originalAmount, interestRate, monthlyPayment, remainingTerm, dueDate } = req.body;

    // Get or create financial profile
    let profile = await prisma.financialProfile.findUnique({
      where: { userId: req.userId }
    });

    if (!profile) {
      profile = await prisma.financialProfile.create({
        data: {
          userId: req.userId,
          monthlyIncome: 0,
          monthlyExpenses: 0
        }
      });
    }

    const loan = await prisma.loan.create({
      data: {
        profileId: profile.id,
        name,
        type,
        balance,
        originalAmount,
        interestRate,
        monthlyPayment,
        remainingTerm,
        dueDate
      }
    });

    res.status(201).json({ loan });
  } catch (error) {
    console.error('Error creating loan:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.delete('/loans/:id', authenticateToken, async (req: AuthRequest, res): Promise<any> => {
  try {
    if (!req.userId) {
      return res.status(401).json({ error: 'User ID not found' });
    }

    const { id } = req.params;
    if (!id) {
      return res.status(400).json({ error: 'Loan ID is required' });
    }

    // Verify the loan belongs to the user
    const loan = await prisma.loan.findFirst({
      where: {
        id,
        profile: { userId: req.userId }
      }
    });

    if (!loan) {
      return res.status(404).json({ error: 'Loan not found' });
    }

    await prisma.loan.delete({
      where: { id }
    });

    res.json({ message: 'Loan deleted successfully' });
  } catch (error) {
    console.error('Error deleting loan:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Calculate health score
router.post('/calculate', authenticateToken, async (req: AuthRequest, res): Promise<any> => {
  try {
    if (!req.userId) {
      return res.status(401).json({ error: 'User ID not found' });
    }

    const profile = await prisma.financialProfile.findUnique({
      where: { userId: req.userId },
      include: {
        incomes: true,
        expenses: true,
        creditCards: true,
        loans: true
      }
    });

    if (!profile) {
      return res.status(404).json({ error: 'Financial profile not found' });
    }

    // Calculate health score components
    const monthlyIncome = profile.incomes.reduce((sum, income) => {
      const multipliers = { WEEKLY: 4.33, BIWEEKLY: 2.17, MONTHLY: 1, QUARTERLY: 0.33, ANNUALLY: 0.083 };
      return sum + income.amount * (multipliers[income.frequency as keyof typeof multipliers] || 1);
    }, 0);

    const monthlyExpenses = profile.expenses.reduce((sum, expense) => {
      const multipliers = { WEEKLY: 4.33, BIWEEKLY: 2.17, MONTHLY: 1, QUARTERLY: 0.33, ANNUALLY: 0.083 };
      return sum + expense.amount * (multipliers[expense.frequency as keyof typeof multipliers] || 1);
    }, 0);

    const totalDebt = profile.creditCards.reduce((sum, card) => sum + card.balance, 0) +
                     profile.loans.reduce((sum, loan) => sum + loan.balance, 0);

    const debtToIncomeRatio = monthlyIncome > 0 ? totalDebt / monthlyIncome : 0;
    const emergencyFundRatio = profile.emergencyFund && monthlyExpenses > 0 ? profile.emergencyFund / monthlyExpenses : 0;
    const savingsRate = monthlyIncome > 0 ? (monthlyIncome - monthlyExpenses) / monthlyIncome : 0;

    // Calculate weighted health score (0-100)
    let healthScore = 0;
    
    // Debt-to-income ratio (30% weight)
    if (debtToIncomeRatio <= 0.2) healthScore += 30;
    else if (debtToIncomeRatio <= 0.4) healthScore += 20;
    else if (debtToIncomeRatio <= 0.6) healthScore += 10;
    
    // Emergency fund (25% weight)
    if (emergencyFundRatio >= 6) healthScore += 25;
    else if (emergencyFundRatio >= 3) healthScore += 20;
    else if (emergencyFundRatio >= 1) healthScore += 15;
    else if (emergencyFundRatio > 0) healthScore += 10;
    
    // Credit utilization (20% weight) - simplified
    healthScore += 15; // Placeholder
    
    // Savings rate (15% weight)
    if (savingsRate >= 0.2) healthScore += 15;
    else if (savingsRate >= 0.1) healthScore += 12;
    else if (savingsRate >= 0.05) healthScore += 8;
    else if (savingsRate > 0) healthScore += 5;
    
    // Credit score (10% weight)
    if (profile.creditScore) {
      if (profile.creditScore >= 750) healthScore += 10;
      else if (profile.creditScore >= 700) healthScore += 8;
      else if (profile.creditScore >= 650) healthScore += 6;
      else if (profile.creditScore >= 600) healthScore += 4;
    }

    const distressRisk = healthScore >= 70 ? 'LOW' : healthScore >= 40 ? 'MEDIUM' : 'HIGH';
    
    const recommendations = [];
    if (debtToIncomeRatio > 0.4) recommendations.push('Focus on debt reduction');
    if (emergencyFundRatio < 3) recommendations.push('Build emergency fund');
    if (savingsRate < 0.1) recommendations.push('Increase savings rate');

    res.json({
      healthScore: Math.round(healthScore),
      components: {
        debtToIncomeRatio,
        emergencyFundRatio,
        savingsRate,
        creditScore: profile.creditScore
      },
      distressRisk,
      recommendations
    });
  } catch (error) {
    console.error('Error calculating health score:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;