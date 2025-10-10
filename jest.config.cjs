module.exports = {
  testEnvironment: 'jsdom', // for React components
  transform: {
    '^.+\.(js|jsx|ts|tsx)$': 'ts-jest'
  },
  moduleFileExtensions: ['js', 'jsx', 'ts', 'tsx'],
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js']
};