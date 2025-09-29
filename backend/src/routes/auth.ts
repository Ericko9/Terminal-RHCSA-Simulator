import { Router, Request, Response, NextFunction } from 'express';
import { loginValidation, registerValidation, handleValidationErrors } from '../middleware/validation';
import { AuthController } from '../controllers';

const router = Router();

// @route   POST /api/auth/login
// @desc    Authenticate user and get token
// @access  Public
router.post('/login', loginValidation, handleValidationErrors, AuthController.login);

// @route   POST /api/auth/register
// @desc    Register a new user
// @access  Public
router.post('/register', registerValidation, handleValidationErrors, AuthController.register);

// @route   GET /api/auth/me
// @desc    Get current user info
// @access  Private
router.get('/me', AuthController.getMe);

// @route   POST /api/auth/logout
// @desc    Logout user (client-side token removal)
// @access  Private
router.post('/logout', AuthController.logout);

export default router;
