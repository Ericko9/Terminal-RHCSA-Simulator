import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { Request, Response, NextFunction } from 'express';
import { User } from '../types';
import { AppError } from './errorHandler';
import mongoose from 'mongoose';

export const hashPassword = async (password: string): Promise<string> => {
  const salt = await bcrypt.genSalt(12);
  return bcrypt.hash(password, salt);
};

export const comparePassword = async (password: string, hashedPassword: string): Promise<boolean> => {
  return bcrypt.compare(password, hashedPassword);
};

export const generateToken = (userId: string): string => {
  const secret = process.env.JWT_SECRET || 'fallback-secret';
  const expiresIn = process.env.JWT_EXPIRES_IN || '24h';

  return jwt.sign({ userId }, secret, { expiresIn } as jwt.SignOptions);
};

export const verifyToken = (token: string): { userId: string } => {
  const secret = process.env.JWT_SECRET || 'fallback-secret';

  try {
    const decoded = jwt.verify(token, secret) as { userId: string };
    return decoded;
  } catch (error) {
    throw new AppError('Invalid or expired token', 401);
  }
};

export const authenticate = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new AppError('Access denied. No token provided.', 401);
    }

    const token = authHeader.substring(7);
    const decoded = verifyToken(token);

    // Here you would typically fetch the user from database
    // For now, we'll create a mock user object
    (req as any).user = {
      _id: new mongoose.Types.ObjectId('507f1f77bcf86cd799439011'),
      username: 'admin',
      email: 'admin@example.com',
      password: 'hashedpassword',
      role: 'admin' as const,
      createdAt: new Date(),
      updatedAt: new Date()
    } as User;

    next();
  } catch (error) {
    next(error);
  }
};

export const authorizeAdmin = (req: Request, res: Response, next: NextFunction): void => {
  const user = (req as any).user;

  if (!user || user.role !== 'admin') {
    throw new AppError('Access denied. Admin privileges required.', 403);
  }

  next();
};
