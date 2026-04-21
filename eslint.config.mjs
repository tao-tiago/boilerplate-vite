import js from "@eslint/js"
import eslintConfigPrettier from "eslint-config-prettier/flat"
import prettierPlugin from "eslint-plugin-prettier"
import simpleImportSort from "eslint-plugin-simple-import-sort"
import tsEslint from "typescript-eslint"
import pluginReactHooks from "eslint-plugin-react-hooks"
import pluginReact from "eslint-plugin-react"
import globals from "globals"

const config = [
  js.configs.recommended,
  ...tsEslint.configs.recommended,
  {
    files: ["**/*.js", "**/*.ts", "**/*.tsx"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module"
    },
    ignores: ["dist/*"],
    plugins: {
      prettier: prettierPlugin,
      "simple-import-sort": simpleImportSort
    },
    rules: {
      "prettier/prettier": "error",
      "simple-import-sort/exports": "error",
      "simple-import-sort/imports": [
        "error",
        {
          groups: [
            // Side effect imports
            ["^\\u0000"],
            // `react` first, `next` second, then packages starting with a character
            ["^react", "^next", "^@[a-z]", "^[a-z]"],
            // RTL packages
            ["^@testing-library"],
            ["^@/[a-z]"],
            ["^@/\\.\\./[a-z]"],
            // Imports starting with `../`
            ["^\\.\\.(?!/?$)", "^\\.\\./?$"],
            // Imports starting with `./`
            ["^\\./(?=.*/)(?!/?$)", "^\\.(?!/?$)", "^\\./?$"],
            // Style imports
            ["^.+\\.s?css$"]
          ]
        }
      ],
      "no-undef": "off",
      "no-console": "error",
      semi: ["error", "never"],
      "comma-dangle": ["error", "never"],
      quotes: ["error", "double"],
      "comma-spacing": [
        "error",
        {
          before: false,
          after: true
        }
      ],
      "@typescript-eslint/no-namespace": "off",
      "@typescript-eslint/no-explicit-any": "warn",
      "@typescript-eslint/no-var-requires": "error",
      "@typescript-eslint/consistent-generic-constructors": "warn",
      "@typescript-eslint/consistent-type-definitions": ["error", "type"],
      "@typescript-eslint/no-unused-vars": [
        "error",
        {
          argsIgnorePattern: "^_",
          varsIgnorePattern: "^_",
          caughtErrorsIgnorePattern: "^_",
          ignoreRestSiblings: true,
          destructuredArrayIgnorePattern: "[A-Z]",
          caughtErrors: "none"
        }
      ],
      "@typescript-eslint/explicit-module-boundary-types": "off",
      "@typescript-eslint/ban-ts-comment": "warn"
    }
  },
  eslintConfigPrettier,
  {
    ...pluginReact.configs.flat.recommended,
    languageOptions: {
      ...pluginReact.configs.flat.recommended.languageOptions,
      globals: {
        ...globals.browser,
        ...globals.node,
        ...globals.jest,
      }
    }
  },
  {
    plugins: { "react-hooks": pluginReactHooks },
    settings: { react: { version: "detect" } },
    rules: {
      ...pluginReactHooks.configs.recommended.rules,
      "react/react-in-jsx-scope": "off",
      "react/jsx-uses-vars": "error",
      "react/no-array-index-key": "warn",
      "react/forbid-elements": [
        2,
        {
          "forbid": []
        }
      ],
      "react/forbid-dom-props": [
        2,
        {
          "forbid": []
        }
      ],
      "react/jsx-indent": [
        2,
        2,
        {
          "checkAttributes": true,
          "indentLogicalExpressions": true
        }
      ],
      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": "warn",
      "react/prop-types": "off",
      "react/react-in-jsx-scope": "off"
    },
  }
];

export default config
