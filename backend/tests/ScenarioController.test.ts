import { ScenarioController } from '../src/controllers/ScenarioController';
import { ScenarioModel } from '../src/models';

// Mock the dependencies
jest.mock('../src/models', () => ({
  ScenarioModel: {
    find: jest.fn(),
    findOne: jest.fn(),
    findOneAndUpdate: jest.fn(),
    findOneAndDelete: jest.fn(),
    create: jest.fn()
  }
}));

describe('ScenarioController', () => {
  let mockReq: any;
  let mockRes: any;
  let mockNext: jest.Mock;

  beforeEach(() => {
    mockReq = {
      params: {},
      query: {},
      body: {}
    };
    mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn()
    };
    mockNext = jest.fn();
    jest.clearAllMocks();
  });

  describe('getAllScenarios', () => {
    it('should return all scenarios successfully', async () => {
      const mockScenarios = [
        {
          _id: '507f1f77bcf86cd799439011',
          id: 'scenario-1',
          name: 'Test Scenario',
          description: 'A test scenario',
          mode: 'learning',
          difficulty: 'beginner'
        }
      ];

      (ScenarioModel.find as jest.Mock).mockResolvedValue(mockScenarios);

      await ScenarioController.getAllScenarios(mockReq, mockRes, mockNext);

      expect(ScenarioModel.find).toHaveBeenCalledWith({});
      expect(mockRes.status).toHaveBeenCalledWith(200);
      expect(mockRes.json).toHaveBeenCalledWith({
        success: true,
        data: mockScenarios,
        message: 'Found 1 scenarios'
      });
    });

    it('should filter scenarios by mode', async () => {
      mockReq.query = { mode: 'learning' };
      const mockScenarios = [
        {
          _id: '507f1f77bcf86cd799439011',
          id: 'scenario-1',
          name: 'Learning Scenario',
          mode: 'learning'
        }
      ];

      (ScenarioModel.find as jest.Mock).mockResolvedValue(mockScenarios);

      await ScenarioController.getAllScenarios(mockReq, mockRes, mockNext);

      expect(ScenarioModel.find).toHaveBeenCalledWith({ mode: 'learning' });
    });
  });

  describe('getScenarioById', () => {
    it('should return scenario from database', async () => {
      const mockScenario = {
        _id: '507f1f77bcf86cd799439011',
        id: 'scenario-1',
        name: 'Test Scenario',
        description: 'A test scenario'
      };

      mockReq.params = { id: 'scenario-1' };
      (ScenarioModel.findOne as jest.Mock).mockResolvedValue(mockScenario);

      await ScenarioController.getScenarioById(mockReq, mockRes, mockNext);

      expect(ScenarioModel.findOne).toHaveBeenCalledWith({ id: 'scenario-1' });
      expect(mockRes.status).toHaveBeenCalledWith(200);
      expect(mockRes.json).toHaveBeenCalledWith({
        success: true,
        data: mockScenario
      });
    });
  });

  describe('createScenario', () => {
    it('should create scenario successfully', async () => {
      const mockUser = {
        _id: '507f1f77bcf86cd799439011',
        username: 'admin',
        role: 'admin'
      };

      const mockScenario = {
        _id: '507f1f77bcf86cd799439011',
        id: 'new-scenario',
        name: 'New Scenario',
        description: 'A new scenario',
        createdBy: '507f1f77bcf86cd799439011'
      };

      mockReq.body = {
        id: 'new-scenario',
        name: 'New Scenario',
        description: 'A new scenario'
      };
      mockReq.user = mockUser;

      (ScenarioModel.findOne as jest.Mock).mockResolvedValue(null);
      (ScenarioModel.create as jest.Mock).mockResolvedValue(mockScenario);

      await ScenarioController.createScenario(mockReq, mockRes, mockNext);

      expect(ScenarioModel.create).toHaveBeenCalledWith({
        id: 'new-scenario',
        name: 'New Scenario',
        description: 'A new scenario',
        createdBy: '507f1f77bcf86cd799439011'
      });
      expect(mockRes.status).toHaveBeenCalledWith(201);
      expect(mockRes.json).toHaveBeenCalledWith({
        success: true,
        data: mockScenario,
        message: 'Scenario created successfully'
      });
    });
  });

  describe('getScenariosByMode', () => {
    it('should return learning scenarios', async () => {
      const mockScenarios = [
        {
          _id: '507f1f77bcf86cd799439011',
          id: 'learning-1',
          name: 'Learning Scenario 1',
          mode: 'learning'
        }
      ];

      mockReq.params = { mode: 'learning' };
      (ScenarioModel.find as jest.Mock).mockResolvedValue(mockScenarios);

      await ScenarioController.getScenariosByMode(mockReq, mockRes, mockNext);

      expect(ScenarioModel.find).toHaveBeenCalledWith({ mode: 'learning' });
      expect(mockRes.status).toHaveBeenCalledWith(200);
      expect(mockRes.json).toHaveBeenCalledWith({
        success: true,
        data: mockScenarios,
        message: 'Found 1 learning scenarios'
      });
    });

    it('should reject invalid mode', async () => {
      mockReq.params = { mode: 'invalid' };

      await ScenarioController.getScenariosByMode(mockReq, mockRes, mockNext);

      expect(mockNext).toHaveBeenCalledWith(
        expect.objectContaining({
          message: 'Invalid mode. Must be learning or test'
        })
      );
    });
  });
});
