import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { Request, Response, NextFunction } from 'express';

export const hashPassword = async (password: string): Promise<string> => {
  const saltRounds = 12;
  return await bcrypt.hash(password, saltRounds);
};

export const comparePassword = async (password: string, hashedPassword: string): Promise<boolean> => {
  return await bcrypt.compare(password, hashedPassword);
};

export const generateToken = (userId: string): string => {
  const secretKey = process.env.JWT_SECRET || 'fallback-secret-key';
  return jwt.sign({ userId }, secretKey, { expiresIn: '7d' });
};

export const verifyToken = (token: string): string | null => {
  try {
    const secretKey = process.env.JWT_SECRET || 'fallback-secret-key';
    const decoded = jwt.verify(token, secretKey) as { userId: string };
    return decoded.userId;
  } catch (error) {
    return null;
  }
};

export interface AuthRequest extends Request {
  userId?: string;
}

export const authenticateToken = (req: AuthRequest, res: Response, next: NextFunction): void => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    res.status(401).json({ error: 'Access token required' });
    return;
  }

  const userId = verifyToken(token);
  if (!userId) {
    res.status(403).json({ error: 'Invalid or expired token' });
    return;
  }

  req.userId = userId;
  next();
};