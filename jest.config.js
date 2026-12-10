module.exports = {
  preset: "jest-preset-angular",
  roots: ["<rootDir>/src/"],
  testMatch: ["**/+(*.)+(spec).+(ts|js)"],
  setupFilesAfterEnv: ["<rootDir>/setup-jest.ts"],
  collectCoverage: true,
  collectCoverageFrom: [
    "src/app/**/*.ts",
    "!src/app/**/user-mock.service.ts",
    "!src/app/app.config.ts",
    "!src/app/app.routes.ts",
    "!src/app/shared/material.module.ts",
  ],
  coverageReporters: ["html"],
};
