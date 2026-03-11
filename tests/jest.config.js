module.exports = {
  testEnvironment: "jsdom",
  rootDir: "..",
  setupFilesAfterEnv: ["<rootDir>/tests/jest-setup.js"],
  transform: {
    "^.+\\.jsx?$": "babel-jest",
  },
  moduleNameMapper: {
    "\\.(css|scss)$": "<rootDir>/tests/helpers/styleMock.js",
    "\\.(ttf|woff|woff2|svg|png|jpg)$": "<rootDir>/tests/helpers/fileMock.js",
    "^@components/(.*)$": "<rootDir>/src/components/$1",
  },
  testMatch: ["<rootDir>/tests/**/*.spec.{js,jsx}"],
};
