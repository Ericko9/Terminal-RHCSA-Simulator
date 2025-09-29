import { Request, Response, NextFunction } from 'express';
import { DatabaseService } from '../services/DatabaseService';
import { generateToken, hashPassword, comparePassword } from '../middleware/authImproved';
import { AppError } from '../middleware/errorHandler';
import { ApiResponse } from '../types';

export class AuthController {
  /**
   * Register a new user
   */
  static async register(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { username, password, email } = req.body;

      // Check if user already exists
      const existingUser = await DatabaseService.findUserByUsername(username) ||
                          (email ? await DatabaseService.findUserByEmail(email) : null);

      if (existingUser) {
        throw new AppError('User already exists with this username or email', 400);
      }

      // Hash password
      const hashedPassword = await hashPassword(password);

      // Create new user
      const user = await DatabaseService.createUser({
        username: username.toLowerCase(),
        password: hashedPassword,
        email: email?.toLowerCase(),
        role: 'user'
      });

      const token = generateToken(user._id.toString());

      const response: ApiResponse = {
        success: true,
        data: {
          user: {
            id: user._id,
            username: user.username,
            email: user.email,
            role: user.role
          },
          token
        },
        message: 'User registered successfully'
      };

      res.status(201).json(response);
    } catch (error) {
      next(error);
    }
  }

  /**
   * Authenticate user and return token
   */
  static async login(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { username, password } = req.body;

      // Check admin credentials first (for demo purposes)
      const adminUsername = process.env.ADMIN_USERNAME || 'admin';
      const adminPassword = process.env.ADMIN_PASSWORD || 'admin123';

      if (username === adminUsername && password === adminPassword) {
        const token = generateToken('admin-user-id');

        const response: ApiResponse = {
          success: true,
          data: {
            user: {
              id: 'admin-user-id',
              username: adminUsername,
              role: 'admin'
            },
            token
          },
          message: 'Login successful'
        };

        res.status(200).json(response);
        return;
      }

      // Check database for regular users
      const user = await DatabaseService.findUserByUsername(username);

      if (!user) {
        throw new AppError('Invalid credentials', 401);
      }

      const isPasswordValid = await comparePassword(password, user.password);

      if (!isPasswordValid) {
        throw new AppError('Invalid credentials', 401);
      }

      const token = generateToken(user._id.toString());

      const response: ApiResponse = {
        success: true,
        data: {
          user: {
            id: user._id,
            username: user.username,
            email: user.email,
            role: user.role
          },
          token
        },
        message: 'Login successful'
      };

      res.status(200).json(response);
    } catch (error) {
      next(error);
    }
  }

  /**
   * Get current user information
   */
  static async getMe(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const user = (req as any).user;

      const response: ApiResponse = {
        success: true,
        data: {
          user: {
            id: user._id,
            username: user.username,
            email: user.email,
            role: user.role
          }
        }
      };

      res.status(200).json(response);
    } catch (error) {
      next(error);
    }
  }

  /**
   * Logout user (client-side token removal)
   */
  static async logout(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const response: ApiResponse = {
        success: true,
        message: 'Logout successful'
      };

      res.status(200).json(response);
    } catch (error) {
      next(error);
    }
  }
}
