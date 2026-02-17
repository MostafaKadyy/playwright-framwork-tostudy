/**
 * ========================================
 * Type Definitions for Mazaady Test Automation
 * ========================================
 *
 * Centralized type definitions to ensure type safety
 * across the entire test framework.
 */

/** Environment configuration interface */
export interface EnvironmentConfig {
  baseURL: string;
  headless: boolean;
  slowMo: number;
  defaultTimeout: number;
  navigationTimeout: number;
  expectTimeout: number;
}

/** Test user credentials */
export interface UserCredentials {
  email: string;
  password: string;
}

/** Login test data structure */
export interface LoginTestData {
  validUser: UserCredentials;
  invalidUser: UserCredentials;
  emptyCredentials: UserCredentials;
  invalidEmail: UserCredentials;
  invalidPassword: UserCredentials;
}

/** Generic test data wrapper */
export interface TestData<T> {
  description: string;
  data: T;
  expected: {
    success: boolean;
    message?: string;
    redirectUrl?: string;
  };
}

/** Page element locator definition */
export interface ElementLocator {
  selector: string;
  description: string;
  timeout?: number;
}

/** Screenshot options */
export interface ScreenshotOptions {
  name: string;
  fullPage?: boolean;
  path?: string;
}

/** Shipping / pickup address for a product listing */
export interface ProductAddress {
  name: string;
  country: string;
  state?: string;
  city: string;
  addressDetails: string;
}

/**
 * Full data object for creating an auction product.
 * Maps 1:1 to the wizard fields in AddProductPage.
 */
export interface AuctionProductData {
  /** Product / auction name */
  name: string;
  /** Number of items */
  quantity: number;
  /** Unit type — e.g., 'Piece', 'Kg', 'Set' */
  unit: string;
  /** Product description */
  description: string;
  /** Main category name */
  category: string;
  /** Sub-category name */
  subCategory: string;
  /** Shipping address */
  address: ProductAddress;
  /** Starting bid value (required) */
  startingBid: number;
  /** Bid increment value (required) */
  bidIncrement: number;
  /** Buy Now price (optional) */
  buyNowValue?: number;
  /** Down payment amount (optional) */
  downPayment?: number;
}

/** API response structure (for any API interactions) */
export interface ApiResponse<T = unknown> {
  status: number;
  data: T;
  message?: string;
}
