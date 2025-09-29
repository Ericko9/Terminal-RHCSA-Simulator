// Test setup file
import { jest } from '@jest/globals';

// Set up global test environment
global.jest = jest;

// Mock console methods to reduce noise during testing
global.console = {
  ...console,
  log: jest.fn(),
  error: jest.fn(),
  warn: jest.fn(),
  info: jest.fn(),
};
