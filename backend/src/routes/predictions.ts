import { Router } from 'express';
import prisma from '../utils/database';
import { authenticateToken, AuthRequest } from '../utils/auth';

const router: Router = Router();
const ML_SERVICE_URL = process.env.ML_SERVICE_URL || 'http://localhost:5000';

async function callMLService(endpoint: string, data: any): Promise<any> {
  try {
    const response = await fetch(`${ML_SERVICE_URL}${endpoint}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error(`ML service responded with status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('ML service error:', error);
    throw error;
  }
}

router.get('/health-score', authenticateToken, async (req: AuthRequest, res): Promise<any> => {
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

    const mlResult = await callMLService('/predict/health-score', profile);
    
    // Store prediction in database
    await prisma.prediction.create({
      data: {
        userId: req.userId,
        healthScore: mlResult.health_score,
        distressRisk: 'LOW', // Default
        confidence: 0.85,
        recommendations: JSON.stringify([]),
        modelVersion: '1.0'
      }
    });

    res.json(mlResult);
  } catch (error) {
    console.error('Health score prediction error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.get('/distress-risk', authenticateToken, async (req: AuthRequest, res): Promise<any> => {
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

    const mlResult = await callMLService('/predict/distress-risk', profile);

    res.json(mlResult);
  } catch (error) {
    console.error('Distress risk prediction error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.get('/comprehensive', authenticateToken, async (req: AuthRequest, res): Promise<any> => {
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

    const mlResult = await callMLService('/predict/comprehensive', profile);
    
    // Store comprehensive prediction in database
    await prisma.prediction.create({
      data: {
        userId: req.userId,
        healthScore: mlResult.health_score,
        distressRisk: mlResult.distress_risk,
        monthsToTrouble: mlResult.months_to_trouble,
        confidence: mlResult.confidence,
        recommendations: JSON.stringify(mlResult.recommendations),
        modelVersion: '1.0'
      }
    });

    res.json(mlResult);
  } catch (error) {
    console.error('Comprehensive prediction error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.get('/recommendations', authenticateToken, async (req: AuthRequest, res): Promise<any> => {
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

    const mlResult = await callMLService('/recommendations', profile);

    res.json(mlResult);
  } catch (error) {
    console.error('Recommendations error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;