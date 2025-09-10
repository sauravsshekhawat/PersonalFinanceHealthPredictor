import { Router } from 'express';
import prisma from '../utils/database';
import { authenticateToken, AuthRequest } from '../utils/auth';

const router: Router = Router();

// Get all goals for a user
router.get('/', authenticateToken, async (req: AuthRequest, res): Promise<any> => {
  try {
    if (!req.userId) {
      return res.status(401).json({ error: 'User ID not found' });
    }

    const goals = await prisma.goal.findMany({
      where: { userId: req.userId },
      orderBy: [
        { priority: 'desc' },
        { createdAt: 'desc' }
      ]
    });

    res.json({ goals });
  } catch (error) {
    console.error('Error fetching goals:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Create a new goal
router.post('/', authenticateToken, async (req: AuthRequest, res): Promise<any> => {
  try {
    const {
      name,
      type,
      targetAmount,
      currentAmount,
      targetDate,
      priority,
      status,
      description
    } = req.body;

    if (!req.userId) {
      return res.status(401).json({ error: 'User ID not found' });
    }

    const goal = await prisma.goal.create({
      data: {
        userId: req.userId,
        name,
        type,
        targetAmount,
        currentAmount: currentAmount || 0,
        targetDate: targetDate ? new Date(targetDate) : null,
        priority: priority || 'MEDIUM',
        status: status || 'ACTIVE',
        description
      }
    });

    res.status(201).json({ goal });
  } catch (error) {
    console.error('Error creating goal:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Update a goal
router.put('/:id', authenticateToken, async (req: AuthRequest, res): Promise<any> => {
  try {
    if (!req.userId) {
      return res.status(401).json({ error: 'User ID not found' });
    }

    const { id } = req.params;
    if (!id) {
      return res.status(400).json({ error: 'Goal ID is required' });
    }
    const {
      name,
      type,
      targetAmount,
      currentAmount,
      targetDate,
      priority,
      status,
      description
    } = req.body;

    // Verify the goal belongs to the user
    const existingGoal = await prisma.goal.findFirst({
      where: {
        id,
        userId: req.userId
      }
    });

    if (!existingGoal) {
      return res.status(404).json({ error: 'Goal not found' });
    }

    const goal = await prisma.goal.update({
      where: { id },
      data: {
        name,
        type,
        targetAmount,
        currentAmount,
        targetDate: targetDate ? new Date(targetDate) : null,
        priority,
        status,
        description
      }
    });

    res.json({ goal });
  } catch (error) {
    console.error('Error updating goal:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Update goal progress (add to current amount)
router.patch('/:id/progress', authenticateToken, async (req: AuthRequest, res): Promise<any> => {
  try {
    if (!req.userId) {
      return res.status(401).json({ error: 'User ID not found' });
    }

    const { id } = req.params;
    if (!id) {
      return res.status(400).json({ error: 'Goal ID is required' });
    }
    const { amount } = req.body;

    // Verify the goal belongs to the user
    const existingGoal = await prisma.goal.findFirst({
      where: {
        id,
        userId: req.userId
      }
    });

    if (!existingGoal) {
      return res.status(404).json({ error: 'Goal not found' });
    }

    const newCurrentAmount = Math.min(
      existingGoal.currentAmount + amount,
      existingGoal.targetAmount
    );

    const goal = await prisma.goal.update({
      where: { id },
      data: {
        currentAmount: newCurrentAmount,
        status: newCurrentAmount >= existingGoal.targetAmount ? 'COMPLETED' : existingGoal.status
      }
    });

    res.json({ goal });
  } catch (error) {
    console.error('Error updating goal progress:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Delete a goal
router.delete('/:id', authenticateToken, async (req: AuthRequest, res): Promise<any> => {
  try {
    if (!req.userId) {
      return res.status(401).json({ error: 'User ID not found' });
    }

    const { id } = req.params;
    if (!id) {
      return res.status(400).json({ error: 'Goal ID is required' });
    }

    // Verify the goal belongs to the user
    const goal = await prisma.goal.findFirst({
      where: {
        id,
        userId: req.userId
      }
    });

    if (!goal) {
      return res.status(404).json({ error: 'Goal not found' });
    }

    await prisma.goal.delete({
      where: { id }
    });

    res.json({ message: 'Goal deleted successfully' });
  } catch (error) {
    console.error('Error deleting goal:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;