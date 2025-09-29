import { UserModel, ScenarioModel, UserProgressModel } from '../models';
import { User, Scenario, UserProgress } from '../types';

export class DatabaseService {
  /**
   * User operations
   */
  static async createUser(userData: Partial<User>): Promise<User> {
    const user = new UserModel(userData);
    return await user.save();
  }

  static async findUserById(id: string): Promise<User | null> {
    return await UserModel.findById(id).select('-password');
  }

  static async findUserByUsername(username: string): Promise<User | null> {
    return await UserModel.findOne({ username: username.toLowerCase() });
  }

  static async findUserByEmail(email: string): Promise<User | null> {
    return await UserModel.findOne({ email: email.toLowerCase() });
  }

  static async updateUser(id: string, updateData: Partial<User>): Promise<User | null> {
    return await UserModel.findByIdAndUpdate(
      id,
      { ...updateData, updatedAt: new Date() },
      { new: true, runValidators: true }
    ).select('-password');
  }

  static async deleteUser(id: string): Promise<User | null> {
    return await UserModel.findByIdAndDelete(id);
  }

  static async getUsersWithPagination(page: number = 1, limit: number = 10, search?: string) {
    let query: any = {};

    if (search) {
      query.$or = [
        { username: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } }
      ];
    }

    const skip = (page - 1) * limit;
    const users = await UserModel.find(query)
      .select('-password')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await UserModel.countDocuments(query);

    return {
      users,
      pagination: {
        current: page,
        total: Math.ceil(total / limit),
        count: users.length,
        totalRecords: total
      }
    };
  }

  /**
   * Scenario operations
   */
  static async createScenario(scenarioData: Partial<Scenario>): Promise<Scenario> {
    const scenario = new ScenarioModel(scenarioData);
    return await scenario.save();
  }

  static async findScenarioById(id: string): Promise<Scenario | null> {
    return await ScenarioModel.findOne({ id });
  }

  static async findScenarios(query: any = {}): Promise<Scenario[]> {
    return await ScenarioModel.find(query).sort({ createdAt: -1 });
  }

  static async updateScenario(id: string, updateData: Partial<Scenario>): Promise<Scenario | null> {
    return await ScenarioModel.findOneAndUpdate(
      { id },
      { ...updateData, updatedAt: new Date() },
      { new: true, runValidators: true }
    );
  }

  static async deleteScenario(id: string): Promise<Scenario | null> {
    return await ScenarioModel.findOneAndDelete({ id });
  }

  static async getScenariosByMode(mode: 'learning' | 'test'): Promise<Scenario[]> {
    return await ScenarioModel.find({ mode }).sort({ difficulty: 1, name: 1 });
  }

  /**
   * User Progress operations
   */
  static async createUserProgress(progressData: Partial<UserProgress>): Promise<UserProgress> {
    const progress = new UserProgressModel(progressData);
    return await progress.save();
  }

  static async findUserProgress(userId: string, scenarioId: string, mode: 'learning' | 'test'): Promise<UserProgress | null> {
    return await UserProgressModel.findOne({ userId, scenarioId, mode });
  }

  static async updateUserProgress(
    userId: string,
    scenarioId: string,
    mode: 'learning' | 'test',
    updateData: Partial<UserProgress>
  ): Promise<UserProgress | null> {
    return await UserProgressModel.findOneAndUpdate(
      { userId, scenarioId, mode },
      { ...updateData, updatedAt: new Date() },
      { new: true, runValidators: true }
    );
  }

  static async getUserStats(userId: string) {
    return await UserProgressModel.aggregate([
      { $match: { userId: require('mongoose').Types.ObjectId(userId) } },
      {
        $group: {
          _id: null,
          totalScenarios: { $sum: 1 },
          averageScore: { $avg: '$score' },
          totalTimeSpent: { $sum: '$timeSpent' }
        }
      }
    ]);
  }
}
