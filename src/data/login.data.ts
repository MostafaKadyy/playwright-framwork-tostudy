import { UserCredentials, TestData } from '../types';

/**
 * ========================================
 * Login Test Data
 * ========================================
 *
 * Separated test data from test logic.
 * This makes tests data-driven and easy to maintain.
 *
 * Data sources can be swapped to:
 *  - JSON files
 *  - CSV files
 *  - Database queries
 *  - API responses
 *  - Environment variables
 */

/** Valid test credentials (from environment or defaults) */
export const VALID_USER: UserCredentials = {
  email: process.env.TEST_USER_EMAIL || 'qa5@gmail.com',
  password: process.env.TEST_USER_PASSWORD || '123456',
};

/** Invalid credentials for negative testing */
export const INVALID_USER: UserCredentials = {
  email: 'invalid@test.com',
  password: 'wrongpassword',
};

/** Empty credentials for validation testing */
export const EMPTY_CREDENTIALS: UserCredentials = {
  email: '',
  password: '',
};

/** Valid email with wrong password */
export const WRONG_PASSWORD: UserCredentials = {
  email: process.env.TEST_USER_EMAIL || 'qa5@gmail.com',
  password: 'wrongpassword123',
};

/** Invalid email format */
export const INVALID_EMAIL_FORMAT: UserCredentials = {
  email: 'not-an-email',
  password: '123456',
};

// ──────────────────────────────────────────
// Data-Driven Test Scenarios
// ──────────────────────────────────────────

/** Collection of login test scenarios for data-driven testing */
export const LOGIN_SCENARIOS: TestData<UserCredentials>[] = [
  {
    description: 'Valid login with correct credentials',
    data: VALID_USER,
    expected: {
      success: true,
      redirectUrl: '/home',
    },
  },
  {
    description: 'Invalid login with wrong email and password',
    data: INVALID_USER,
    expected: {
      success: false,
      message: 'Invalid credentials',
    },
  },
  {
    description: 'Login with empty credentials',
    data: EMPTY_CREDENTIALS,
    expected: {
      success: false,
      message: 'Required field',
    },
  },
  {
    description: 'Login with valid email but wrong password',
    data: WRONG_PASSWORD,
    expected: {
      success: false,
      message: 'Invalid credentials',
    },
  },
  {
    description: 'Login with invalid email format',
    data: INVALID_EMAIL_FORMAT,
    expected: {
      success: false,
      message: 'Invalid email',
    },
  },
];

// ──────────────────────────────────────────
// URL Constants
// ──────────────────────────────────────────

export const URLS = {
  LOGIN: '/login',
  HOME: '/home',
  REGISTER: '/register',
  FORGOT_PASSWORD: '/forgot-password',
  DASHBOARD: '/dashboard',
} as const;
