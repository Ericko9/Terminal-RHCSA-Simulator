import { Router } from 'express';
import { authenticate, authorizeAdmin } from '../middleware/authImproved';
import {
  userIdValidation,
  changePasswordValidation,
  handleValidationErrors,
  commonValidations
} from '../middleware/validation';
import { UserController } from '../controllers';

const router = Router();

// @route   GET /api/users
// @desc    Get all users (admin only)
// @access  Private (Admin only)
router.get(
  '/',
  authenticate,
  authorizeAdmin,
  commonValidations.pagination,
  handleValidationErrors,
  UserController.getAllUsers
);

// @route   GET /api/users/:id
// @desc    Get user by ID
// @access  Private
router.get(
  '/:id',
  authenticate,
  userIdValidation,
  handleValidationErrors,
  UserController.getUserById
);

// @route   PUT /api/users/:id
// @desc    Update user profile
// @access  Private
router.put(
  '/:id',
  authenticate,
  userIdValidation,
  handleValidationErrors,
  UserController.updateUser
);

// @route   DELETE /api/users/:id
// @desc    Delete user (admin only)
// @access  Private (Admin only)
router.delete(
  '/:id',
  authenticate,
  authorizeAdmin,
  userIdValidation,
  handleValidationErrors,
  UserController.deleteUser
);

// @route   POST /api/users/change-password
// @desc    Change user password
// @access  Private
router.post(
  '/change-password',
  authenticate,
  changePasswordValidation,
  handleValidationErrors,
  UserController.changePassword
);

// @route   GET /api/users/:id/stats
// @desc    Get user statistics
// @access  Private
router.get(
  '/:id/stats',
  authenticate,
  userIdValidation,
  handleValidationErrors,
  UserController.getUserStats
);

export default router;
