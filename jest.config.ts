import { JestConfigWithTsJest, pathsToModuleNameMapper } from "ts-jest"

import { compilerOptions } from "./tsconfig.json"

const jestConfig: JestConfigWithTsJest = {
  testMatch: ["**/__test__/**/?(*.)(spec).ts(x)"],
  testEnvironment: "jsdom",
  transform: {
    "^.+\\.[tj]sx?$": [
      "babel-jest",
      {
        presets: [
          "@babel/preset-typescript",
          "@babel/preset-env",
          ["@babel/preset-react", { runtime: "automatic" }]
        ]
      }
    ]
  },
  moduleNameMapper: pathsToModuleNameMapper(compilerOptions.paths, {
    prefix: "<rootDir>/"
  }),
  globalSetup: "<rootDir>/test/globalSetup.ts",
  setupFiles: ["<rootDir>/test/setupFiles.ts"],
  setupFilesAfterEnv: ["<rootDir>/test/setupFilesAfterEnv.ts"],
  coverageReporters: ["lcov", "html"],
  coverageDirectory: "./coverage",
  clearMocks: true,
  reporters: [
    "default",
    [
      "jest-junit",
      {
        outputDirectory: "coverage",
        outputName: "junit.xml",
        suiteName: "jest tests",
        classNameTemplate: "{classname} - {title}",
        titleTemplate: "{classname} - {title}",
        ancestorSeparator: " > ",
        usePathForSuiteName: "true"
      }
    ]
  ],
  coverageThreshold: {
    global: {
      // statements: 80,
      // branches: 80,
      // functions: 80,
      // lines: 80
    }
  },
  collectCoverage: false,
  collectCoverageFrom: ["src/components/**/*.ts(x)", "src/utils/**/*.ts(x)"],
  coveragePathIgnorePatterns: [
    "__test__",
    "routes",
    "index",
    "styled",
    ".d.ts"
  ],
  globals: {
    window: {},
    document: {},
    google: {}
  }
}

export default jestConfig
