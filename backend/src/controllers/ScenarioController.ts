import { Request, Response, NextFunction } from 'express';
import { ScenarioModel, UserModel } from '../models';
import { AppError } from '../middleware/errorHandler';
import { ApiResponse, Scenario } from '../types';
import { mockScenarios } from '../routes/mockData';

export class ScenarioController {
  /**
   * Get all scenarios with optional filtering
   */
  static async getAllScenarios(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { mode, difficulty, search } = req.query;

      let query: any = {};

      if (mode) {
        query.mode = mode;
      }

      if (difficulty) {
        query.difficulty = difficulty;
      }

      if (search) {
        query.$or = [
          { name: { $regex: search, $options: 'i' } },
          { description: { $regex: search, $options: 'i' } }
        ];
      }

      const scenarios = await ScenarioModel.find(query).sort({ createdAt: -1 });

      const response: ApiResponse<Scenario[]> = {
        success: true,
        data: scenarios,
        message: `Found ${scenarios.length} scenarios`
      };

      res.status(200).json(response);
    } catch (error) {
      next(error);
    }
  }

  /**
   * Get scenario by ID
   */
  static async getScenarioById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;

      // Try to find in database first
      let scenario = await ScenarioModel.findOne({ id });

      // If not found in database, check mock data
      if (!scenario) {
        scenario = mockScenarios.find(s => s.id === id) as any;
      }

      if (!scenario) {
        throw new AppError('Scenario not found', 404);
      }

      const response: ApiResponse<Scenario> = {
        success: true,
        data: scenario
      };

      res.status(200).json(response);
    } catch (error) {
      next(error);
    }
  }

  /**
   * Create a new scenario
   */
  static async createScenario(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const scenarioData = req.body;
      const user = (req as any).user;

      // Check if scenario ID already exists
      const existingScenario = await ScenarioModel.findOne({ id: scenarioData.id });
      if (existingScenario) {
        throw new AppError('Scenario with this ID already exists', 400);
      }

      // Create new scenario
      const scenario = new ScenarioModel({
        ...scenarioData,
        createdBy: user._id
      });

      await scenario.save();

      const response: ApiResponse<Scenario> = {
        success: true,
        data: scenario,
        message: 'Scenario created successfully'
      };

      res.status(201).json(response);
    } catch (error) {
      next(error);
    }
  }

  /**
   * Update an existing scenario
   */
  static async updateScenario(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;
      const updateData = req.body;
      const user = (req as any).user;

      const scenario = await ScenarioModel.findOneAndUpdate(
        { id },
        { ...updateData, updatedAt: new Date() },
        { new: true, runValidators: true }
      );

      if (!scenario) {
        throw new AppError('Scenario not found', 404);
      }

      const response: ApiResponse<Scenario> = {
        success: true,
        data: scenario,
        message: 'Scenario updated successfully'
      };

      res.status(200).json(response);
    } catch (error) {
      next(error);
    }
  }

  /**
   * Delete a scenario
   */
  static async deleteScenario(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;

      const scenario = await ScenarioModel.findOneAndDelete({ id });

      if (!scenario) {
        throw new AppError('Scenario not found', 404);
      }

      const response: ApiResponse = {
        success: true,
        message: 'Scenario deleted successfully'
      };

      res.status(200).json(response);
    } catch (error) {
      next(error);
    }
  }

  /**
   * Get scenarios by mode (learning/test)
   */
  static async getScenariosByMode(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { mode } = req.params;

      if (!['learning', 'test'].includes(mode)) {
        throw new AppError('Invalid mode. Must be learning or test', 400);
      }

      const scenarios = await ScenarioModel.find({ mode }).sort({ difficulty: 1, name: 1 });

      const response: ApiResponse<Scenario[]> = {
        success: true,
        data: scenarios,
        message: `Found ${scenarios.length} ${mode} scenarios`
      };

      res.status(200).json(response);
    } catch (error) {
      next(error);
    }
  }
}
