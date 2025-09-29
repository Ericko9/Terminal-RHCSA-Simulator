// Authentication middleware
export { authenticate, authorizeAdmin, generateToken, hashPassword, comparePassword, verifyToken } from './authImproved';

// Error handling middleware
export { errorHandler, notFound, AppError } from './errorHandler';

// Logging middleware
export { requestLogger, errorLogger } from './logger';

// Validation middleware
export {
  handleValidationErrors,
  loginValidation,
  registerValidation,
  scenarioIdValidation,
  createScenarioValidation,
  userIdValidation,
  changePasswordValidation,
  commonValidations
} from './validation';
