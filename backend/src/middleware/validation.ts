import { body, param, query, validationResult } from 'express-validator';
import { Request, Response, NextFunction } from 'express';
import { AppError } from './errorHandler';

// Common validation rules
export const commonValidations = {
  objectId: param('id')
    .isMongoId()
    .withMessage('Invalid ID format'),

  positiveInteger: (field: string) =>
    body(field)
      .isInt({ min: 1 })
      .withMessage(`${field} must be a positive integer`),

  email: body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Please provide a valid email'),

  password: body('password')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters long'),

  username: body('username')
    .trim()
    .isLength({ min: 3, max: 50 })
    .withMessage('Username must be between 3 and 50 characters')
    .matches(/^[a-zA-Z0-9_]+$/)
    .withMessage('Username can only contain letters, numbers, and underscores'),

  optionalEmail: body('email')
    .optional()
    .isEmail()
    .normalizeEmail()
    .withMessage('Please provide a valid email'),

  search: query('search')
    .optional()
    .isLength({ max: 100 })
    .withMessage('Search term cannot exceed 100 characters'),

  pagination: [
    query('page')
      .optional()
      .isInt({ min: 1 })
      .withMessage('Page must be a positive integer'),
    query('limit')
      .optional()
      .isInt({ min: 1, max: 100 })
      .withMessage('Limit must be between 1 and 100')
  ]
};

// Validation middleware
export const handleValidationErrors = (req: Request, res: Response, next: NextFunction): void => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    const errorMessages = errors.array().map(error => error.msg);
    throw new AppError(errorMessages.join(', '), 400);
  }

  next();
};

// Auth validation rules
export const loginValidation = [
  body('username')
    .trim()
    .notEmpty()
    .withMessage('Username is required'),
  body('password')
    .notEmpty()
    .withMessage('Password is required')
];

export const registerValidation = [
  body('username')
    .trim()
    .isLength({ min: 3, max: 50 })
    .withMessage('Username must be between 3 and 50 characters')
    .matches(/^[a-zA-Z0-9_]+$/)
    .withMessage('Username can only contain letters, numbers, and underscores'),
  body('password')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters long'),
  body('email')
    .optional()
    .isEmail()
    .normalizeEmail()
    .withMessage('Please provide a valid email')
];

// Scenario validation rules
export const scenarioIdValidation = [
  param('id')
    .isString()
    .notEmpty()
    .withMessage('Scenario ID is required')
];

export const createScenarioValidation = [
  body('id')
    .isString()
    .notEmpty()
    .withMessage('Scenario ID is required'),
  body('name')
    .isString()
    .notEmpty()
    .withMessage('Scenario name is required'),
  body('description')
    .isString()
    .notEmpty()
    .withMessage('Scenario description is required'),
  body('mode')
    .isIn(['learning', 'test'])
    .withMessage('Mode must be either learning or test'),
  body('difficulty')
    .isIn(['beginner', 'intermediate', 'advanced'])
    .withMessage('Invalid difficulty level'),
  body('environmentType')
    .isIn(['standard-ssh', 'multi-ssh', 'system-console'])
    .withMessage('Invalid environment type'),
  body('terminals')
    .isArray({ min: 1 })
    .withMessage('At least one terminal is required'),
  body('steps')
    .isArray({ min: 1 })
    .withMessage('At least one step is required')
];

// User validation rules
export const userIdValidation = [
  param('id')
    .isMongoId()
    .withMessage('Invalid user ID format')
];

export const changePasswordValidation = [
  body('currentPassword')
    .notEmpty()
    .withMessage('Current password is required'),
  body('newPassword')
    .isLength({ min: 6 })
    .withMessage('New password must be at least 6 characters long')
];
