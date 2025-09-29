import { Request, Response, NextFunction } from 'express';
import { DatabaseService } from '../services/DatabaseService';
import { hashPassword, comparePassword } from '../middleware/authImproved';
import { AppError } from '../middleware/errorHandler';
import { ApiResponse, User } from '../types';

export class UserController {
  /**
   * Get all users (admin only)
   */
  static async getAllUsers(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { page = 1, limit = 10, search } = req.query;

      const pageNum = parseInt(page as string);
      const limitNum = parseInt(limit as string);

      const result = await DatabaseService.getUsersWithPagination(pageNum, limitNum, search as string);

      const response: ApiResponse = {
        success: true,
        data: result,
        message: `Found ${result.users.length} users`
      };

      res.status(200).json(response);
    } catch (error) {
      next(error);
    }
  }

  /**
   * Get user by ID
   */
  static async getUserById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;

      const user = await DatabaseService.findUserById(id);

      if (!user) {
        throw new AppError('User not found', 404);
      }

      const response: ApiResponse<User> = {
        success: true,
        data: user
      };

      res.status(200).json(response);
    } catch (error) {
      next(error);
    }
  }

  /**
   * Update user profile
   */
  static async updateUser(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;
      const updateData = req.body;
      const currentUser = (req as any).user;

      // Users can only update their own profile unless they're admin
      if (currentUser.role !== 'admin' && currentUser._id.toString() !== id) {
        throw new AppError('Access denied. Can only update your own profile.', 403);
      }

      // Remove password from update data if present (should be handled separately)
      delete updateData.password;

      const user = await DatabaseService.updateUser(id, updateData);

      if (!user) {
        throw new AppError('User not found', 404);
      }

      const response: ApiResponse<User> = {
        success: true,
        data: user,
        message: 'User updated successfully'
      };

      res.status(200).json(response);
    } catch (error) {
      next(error);
    }
  }

  /**
   * Delete user (admin only)
   */
  static async deleteUser(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;
      const currentUser = (req as any).user;

      // Prevent admin from deleting themselves
      if (currentUser._id.toString() === id) {
        throw new AppError('Cannot delete your own account', 400);
      }

      const user = await DatabaseService.deleteUser(id);

      if (!user) {
        throw new AppError('User not found', 404);
      }

      const response: ApiResponse = {
        success: true,
        message: 'User deleted successfully'
      };

      res.status(200).json(response);
    } catch (error) {
      next(error);
    }
  }

  /**
   * Change user password
   */
  static async changePassword(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { currentPassword, newPassword } = req.body;
      const user = (req as any).user;

      // Get user from database
      const userDoc = await DatabaseService.findUserById(user._id);

      if (!userDoc) {
        throw new AppError('User not found', 404);
      }

      const isCurrentPasswordValid = await comparePassword(currentPassword, userDoc.password);

      if (!isCurrentPasswordValid) {
        throw new AppError('Current password is incorrect', 400);
      }

      // Hash new password
      const hashedNewPassword = await hashPassword(newPassword);

      // Update password
      await DatabaseService.updateUser(user._id.toString(), {
        password: hashedNewPassword
      });

      const response: ApiResponse = {
        success: true,
        message: 'Password changed successfully'
      };

      res.status(200).json(response);
    } catch (error) {
      next(error);
    }
  }

  /**
   * Get user statistics
   */
  static async getUserStats(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;
      const currentUser = (req as any).user;

      // Users can only view their own stats unless they're admin
      if (currentUser.role !== 'admin' && currentUser._id.toString() !== id) {
        throw new AppError('Access denied. Can only view your own statistics.', 403);
      }

      const user = await DatabaseService.findUserById(id);
      if (!user) {
        throw new AppError('User not found', 404);
      }

      // Get user progress statistics
      const stats = await DatabaseService.getUserStats(id);

      const response: ApiResponse = {
        success: true,
        data: {
          user: {
            id: user._id,
            username: user.username,
            email: user.email,
            role: user.role,
            createdAt: user.createdAt
          },
          stats: stats[0] || {
            totalScenarios: 0,
            averageScore: 0,
            totalTimeSpent: 0
          }
        }
      };

      res.status(200).json(response);
    } catch (error) {
      next(error);
    }
  }
}
