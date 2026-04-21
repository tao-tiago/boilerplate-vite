const jestConfig = {
  setupFiles: ["<rootDir>/test/setupFiles.ts"],
  setupFilesAfterEnv: ["<rootDir>/test/setupFilesAfterEnv.ts"],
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
  coverageReporters: ["lcov", "html"],
  coverageDirectory: "./coverage",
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

  clearMocks: true,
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
    "node_modules",
    "vendor",
    "routes",
    "__tests__",
    "index",
    "styles",
    ".d.ts"
  ],
  testPathIgnorePatterns: [
    "/node_modules/",
    "/pages/",
    "/routes/",
    "App",
    "main"
  ],

  globals: {
    window: {},
    document: {},
    google: {}
  }
}

export default jestConfig
