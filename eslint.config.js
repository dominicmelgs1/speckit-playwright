// ESLint v9 flat config for TS + Playwright
import js from "@eslint/js";
import globals from "globals";
import tsParser from "@typescript-eslint/parser";
import tsPlugin from "@typescript-eslint/eslint-plugin";
import playwright from "eslint-plugin-playwright";

export default [
  js.configs.recommended,
  {
    files: ["**/*.ts"],
    languageOptions: {
      parser: tsParser,
      ecmaVersion: 2021,
      sourceType: "module",
      globals: {
        ...globals.node,
        ...globals.es2021
      }
    },
    plugins: {
      "@typescript-eslint": tsPlugin
    },
    rules: {
      // reasonable TS-friendly defaults; extend as needed
      "no-unused-vars": "off",
      "@typescript-eslint/no-unused-vars": ["warn", { argsIgnorePattern: "^_", varsIgnorePattern: "^_" }]
    }
  },
  // Playwright rules for tests
  {
    files: ["tests/**/*.ts"],
    ...playwright.configs["flat/recommended"],
    rules: {
      ...playwright.configs["flat/recommended"].rules,
      // Allow focused tests locally; CI should use forbidOnly
      "playwright/no-focused-test": "error"
    }
  },
  {
    ignores: [
      "node_modules/",
      "dist/",
      "reports/",
      "allure-results/",
      "playwright-report/",
      "test-results/"
    ]
  }
];
