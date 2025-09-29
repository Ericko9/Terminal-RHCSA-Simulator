module.exports = {
  testEnvironment: 'node',
  testMatch: ['**/tests/**/*.test.ts'],
  preset: 'ts-jest',
  transform: {
    '^.+\\.ts$': 'ts-jest'
  }
};
