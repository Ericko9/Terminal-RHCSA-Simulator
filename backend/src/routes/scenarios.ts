import { Router } from 'express';
import { authenticate, authorizeAdmin } from '../middleware/authImproved';
import {
  scenarioIdValidation,
  createScenarioValidation,
  handleValidationErrors
} from '../middleware/validation';
import { ScenarioController } from '../controllers';

const router = Router();

// @route   GET /api/scenarios
// @desc    Get all scenarios
// @access  Public
router.get('/', ScenarioController.getAllScenarios);

// @route   GET /api/scenarios/:id
// @desc    Get scenario by ID
// @access  Public
router.get('/:id', scenarioIdValidation, handleValidationErrors, ScenarioController.getScenarioById);

// @route   POST /api/scenarios
// @desc    Create a new scenario
// @access  Private (Admin only)
router.post(
  '/',
  authenticate,
  authorizeAdmin,
  createScenarioValidation,
  handleValidationErrors,
  ScenarioController.createScenario
);

// @route   PUT /api/scenarios/:id
// @desc    Update a scenario
// @access  Private (Admin only)
router.put(
  '/:id',
  authenticate,
  authorizeAdmin,
  scenarioIdValidation,
  handleValidationErrors,
  ScenarioController.updateScenario
);

// @route   DELETE /api/scenarios/:id
// @desc    Delete a scenario
// @access  Private (Admin only)
router.delete(
  '/:id',
  authenticate,
  authorizeAdmin,
  scenarioIdValidation,
  handleValidationErrors,
  ScenarioController.deleteScenario
);

// @route   GET /api/scenarios/modes/:mode
// @desc    Get scenarios by mode (learning/test)
// @access  Public
router.get('/modes/:mode', ScenarioController.getScenariosByMode);

export default router;
