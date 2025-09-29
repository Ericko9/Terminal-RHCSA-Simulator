import { Router, Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import { authenticate } from '../middleware/auth';
import { UserProgressModel } from '../models';
import { AppError } from '../middleware/errorHandler';
import { ApiResponse, UserProgress } from '../types';

const router = Router();

// Validation middleware
const progressValidation = [
  body('scenarioId').isString().notEmpty().withMessage('Scenario ID is required'),
  body('mode').isIn(['learning', 'test']).withMessage('Mode must be learning or test'),
  body('score').isNumeric().withMessage('Score must be a number'),
  body('correctAnswers').isNumeric().withMessage('Correct answers must be a number'),
  body('totalSteps').isNumeric().withMessage('Total steps must be a number'),
  body('timeSpent').isNumeric().withMessage('Time spent must be a number'),
  body('answers').isArray().withMessage('Answers must be an array')
];

// @route   GET /api/users/progress
// @desc    Get user's progress for all scenarios
// @access  Private
router.get('/progress', authenticate, async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const user = (req as any).user;
    const { scenarioId, mode } = req.query;

    let query: any = { userId: user._id };

    if (scenarioId) {
      query.scenarioId = scenarioId;
    }

    if (mode) {
      query.mode = mode;
    }

    const progress = await UserProgressModel.find(query)
      .sort({ completedAt: -1 })
      .populate('scenarioId');

    const response: ApiResponse<UserProgress[]> = {
      success: true,
      data: progress,
      message: `Found ${progress.length} progress records`
    };

    res.status(200).json(response);
  } catch (error) {
    next(error);
  }
});

// @route   GET /api/users/progress/:scenarioId/:mode
// @desc    Get user's progress for specific scenario and mode
// @access  Private
router.get('/progress/:scenarioId/:mode', authenticate, async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const user = (req as any).user;
    const { scenarioId, mode } = req.params;

    const progress = await UserProgressModel.findOne({
      userId: user._id,
      scenarioId,
      mode
    });

    if (!progress) {
      throw new AppError('Progress not found', 404);
    }

    const response: ApiResponse<UserProgress> = {
      success: true,
      data: progress
    };

    res.status(200).json(response);
  } catch (error) {
    next(error);
  }
});

// @route   POST /api/users/progress
// @desc    Save user's progress
// @access  Private
router.post('/progress', authenticate, progressValidation, async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      throw new AppError('Validation failed', 400);
    }

    const user = (req as any).user;
    const progressData = req.body;

    // Check if progress already exists
    const existingProgress = await UserProgressModel.findOne({
      userId: user._id,
      scenarioId: progressData.scenarioId,
      mode: progressData.mode
    });

    let progress: any;

    if (existingProgress) {
      // Update existing progress
      progress = await UserProgressModel.findOneAndUpdate(
        { userId: user._id, scenarioId: progressData.scenarioId, mode: progressData.mode },
        { ...progressData, completedAt: new Date() },
        { new: true, runValidators: true }
      );
    } else {
      // Create new progress record
      progress = new UserProgressModel({
        ...progressData,
        userId: user._id,
        completedAt: new Date()
      });
      await progress.save();
    }

    const response: ApiResponse<UserProgress> = {
      success: true,
      data: progress,
      message: 'Progress saved successfully'
    };

    res.status(existingProgress ? 200 : 201).json(response);
  } catch (error) {
    next(error);
  }
});

// @route   GET /api/users/stats
// @desc    Get user's statistics
// @access  Private
router.get('/stats', authenticate, async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const user = (req as any).user;

    const stats = await UserProgressModel.aggregate([
      { $match: { userId: user._id } },
      {
        $group: {
          _id: null,
          totalScenarios: { $sum: 1 },
          averageScore: { $avg: '$score' },
          totalTimeSpent: { $sum: '$timeSpent' },
          scenariosByMode: {
            $push: '$mode'
          },
          scenariosByDifficulty: {
            $push: '$difficulty'
          }
        }
      }
    ]);

    const modeStats = ['learning', 'test'].map(mode => ({
      mode,
      count: stats[0]?.scenariosByMode.filter((m: string) => m === mode).length || 0
    }));

    const response: ApiResponse = {
      success: true,
      data: {
        totalScenarios: stats[0]?.totalScenarios || 0,
        averageScore: Math.round((stats[0]?.averageScore || 0) * 100) / 100,
        totalTimeSpent: stats[0]?.totalTimeSpent || 0,
        timeSpentFormatted: formatTime(stats[0]?.totalTimeSpent || 0),
        modeStats
      }
    };

    res.status(200).json(response);
  } catch (error) {
    next(error);
  }
});

// @route   DELETE /api/users/progress/:scenarioId/:mode
// @desc    Delete user's progress for specific scenario and mode
// @access  Private
router.delete('/progress/:scenarioId/:mode', authenticate, async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const user = (req as any).user;
    const { scenarioId, mode } = req.params;

    const progress = await UserProgressModel.findOneAndDelete({
      userId: user._id,
      scenarioId,
      mode
    });

    if (!progress) {
      throw new AppError('Progress not found', 404);
    }

    const response: ApiResponse = {
      success: true,
      message: 'Progress deleted successfully'
    };

    res.status(200).json(response);
  } catch (error) {
    next(error);
  }
});

// Helper function to format time
const formatTime = (seconds: number): string => {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;

  if (hours > 0) {
    return `${hours}h ${minutes}m ${secs}s`;
  } else if (minutes > 0) {
    return `${minutes}m ${secs}s`;
  } else {
    return `${secs}s`;
  }
};

export default router;
