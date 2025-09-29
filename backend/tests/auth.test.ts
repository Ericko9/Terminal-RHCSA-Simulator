import { AuthController } from '../src/controllers/AuthController';
import { UserModel } from '../src/models';

// Mock the dependencies
jest.mock('../src/models', () => ({
  UserModel: {
    findOne: jest.fn(),
    create: jest.fn()
  }
}));

jest.mock('../src/middleware/authImproved', () => ({
  generateToken: jest.fn(() => 'mock-token'),
  hashPassword: jest.fn(() => Promise.resolve('hashed-password')),
  comparePassword: jest.fn(() => Promise.resolve(true))
}));

describe('AuthController', () => {
  let mockReq: any;
  let mockRes: any;
  let mockNext: jest.Mock;

  beforeEach(() => {
    mockReq = {
      body: {}
    };
    mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn()
    };
    mockNext = jest.fn();
    jest.clearAllMocks();
  });

  describe('login', () => {
    it('should login admin user successfully', async () => {
      mockReq.body = {
        username: 'admin',
        password: 'admin123'
      };

      await AuthController.login(mockReq, mockRes, mockNext);

      expect(mockRes.status).toHaveBeenCalledWith(200);
      expect(mockRes.json).toHaveBeenCalledWith({
        success: true,
        data: {
          user: {
            id: 'admin-user-id',
            username: 'admin',
            role: 'admin'
          },
          token: 'mock-token'
        },
        message: 'Login successful'
      });
    });

    it('should login regular user successfully', async () => {
      const mockUser = {
        _id: '507f1f77bcf86cd799439011',
        username: 'testuser',
        email: 'test@example.com',
        password: 'hashedpassword',
        role: 'user'
      };

      (UserModel.findOne as jest.Mock).mockResolvedValue(mockUser);
      mockReq.body = {
        username: 'testuser',
        password: 'password123'
      };

      await AuthController.login(mockReq, mockRes, mockNext);

      expect(UserModel.findOne).toHaveBeenCalledWith({ username: 'testuser' });
      expect(mockRes.status).toHaveBeenCalledWith(200);
      expect(mockRes.json).toHaveBeenCalledWith({
        success: true,
        data: {
          user: {
            id: '507f1f77bcf86cd799439011',
            username: 'testuser',
            email: 'test@example.com',
            role: 'user'
          },
          token: 'mock-token'
        },
        message: 'Login successful'
      });
    });

    it('should reject invalid credentials', async () => {
      (UserModel.findOne as jest.Mock).mockResolvedValue(null);
      mockReq.body = {
        username: 'nonexistent',
        password: 'password123'
      };

      await AuthController.login(mockReq, mockRes, mockNext);

      expect(mockNext).toHaveBeenCalledWith(
        expect.objectContaining({
          message: 'Invalid credentials'
        })
      );
    });
  });

  describe('register', () => {
    it('should register a new user successfully', async () => {
      const mockUser = {
        _id: '507f1f77bcf86cd799439011',
        username: 'newuser',
        email: 'new@example.com',
        password: 'hashedpassword',
        role: 'user'
      };

      (UserModel.findOne as jest.Mock).mockResolvedValue(null);
      (UserModel.create as jest.Mock).mockResolvedValue(mockUser);

      mockReq.body = {
        username: 'newuser',
        password: 'password123',
        email: 'new@example.com'
      };

      await AuthController.register(mockReq, mockRes, mockNext);

      expect(UserModel.create).toHaveBeenCalledWith({
        username: 'newuser',
        password: 'hashed-password',
        email: 'new@example.com',
        role: 'user'
      });
      expect(mockRes.status).toHaveBeenCalledWith(201);
      expect(mockRes.json).toHaveBeenCalledWith({
        success: true,
        data: {
          user: {
            id: '507f1f77bcf86cd799439011',
            username: 'newuser',
            email: 'new@example.com',
            role: 'user'
          },
          token: 'mock-token'
        },
        message: 'User registered successfully'
      });
    });

    it('should reject duplicate username', async () => {
      const existingUser = {
        _id: '507f1f77bcf86cd799439011',
        username: 'existinguser'
      };

      (UserModel.findOne as jest.Mock).mockResolvedValue(existingUser);

      mockReq.body = {
        username: 'existinguser',
        password: 'password123',
        email: 'existing@example.com'
      };

      await AuthController.register(mockReq, mockRes, mockNext);

      expect(mockNext).toHaveBeenCalledWith(
        expect.objectContaining({
          message: 'User already exists with this username or email'
        })
      );
    });
  });

  describe('getMe', () => {
    it('should return current user info', async () => {
      mockReq.user = {
        _id: '507f1f77bcf86cd799439011',
        username: 'testuser',
        email: 'test@example.com',
        role: 'user'
      };

      await AuthController.getMe(mockReq, mockRes, mockNext);

      expect(mockRes.status).toHaveBeenCalledWith(200);
      expect(mockRes.json).toHaveBeenCalledWith({
        success: true,
        data: {
          user: {
            id: '507f1f77bcf86cd799439011',
            username: 'testuser',
            email: 'test@example.com',
            role: 'user'
          }
        }
      });
    });
  });

  describe('logout', () => {
    it('should logout successfully', async () => {
      await AuthController.logout(mockReq, mockRes, mockNext);

      expect(mockRes.status).toHaveBeenCalledWith(200);
      expect(mockRes.json).toHaveBeenCalledWith({
        success: true,
        message: 'Logout successful'
      });
    });
  });
});
