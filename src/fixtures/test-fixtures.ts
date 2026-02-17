import { test as base } from '@playwright/test';
import { Logger } from '../helpers/Logger';
import { LoginPage } from '../pages/LoginPage';
import { AddProductPage } from '../pages/AddProductPage';
import { ProductDetailsPage } from '../pages/ProductDetailsPage';

/**
 * ========================================
 * Custom Test Fixtures
 * ========================================
 *
 * Extends Playwright's base test with:
 *  - Page object injection (LoginPage, AddProductPage, ProductDetailsPage)
 *  - Automatic logging of test lifecycle
 *  - Shared setup/teardown hooks
 *
 * Usage in tests:
 *   import { test, expect } from '../../src/fixtures/test-fixtures';
 *
 *   test('should login', async ({ loginPage }) => {
 *     await loginPage.login('user@email.com', 'password');
 *   });
 *
 *   test('should create product', async ({ loginPage, addProductPage }) => {
 *     await loginPage.login(email, password);
 *     await addProductPage.createAuctionProduct(data, images);
 *   });
 */

// Define custom fixture types
type CustomFixtures = {
  /** Auto-logging test lifecycle */
  autoLog: void;
  /** Login page object */
  loginPage: LoginPage;
  /** Add Product page object */
  addProductPage: AddProductPage;
  /** Product Details page object */
  productDetailsPage: ProductDetailsPage;
};

/**
 * Extended test function with custom fixtures.
 * Import this instead of '@playwright/test' in your spec files.
 */
export const test = base.extend<CustomFixtures>({
  /**
   * autoLog fixture
   * - Automatically logs test start/end
   * - Captures screenshot on failure
   */
  // eslint-disable-next-line no-empty-pattern
  autoLog: [async ({}, use, testInfo) => {
    Logger.divider(`TEST START: ${testInfo.title}`);
    Logger.info(`Project: ${testInfo.project.name}`);
    Logger.info(`File: ${testInfo.file}`);

    // Run the test
    await use();

    // After test
    if (testInfo.status === 'failed') {
      Logger.error(`TEST FAILED: ${testInfo.title}`);
      Logger.error(`Error: ${testInfo.error?.message}`);
    } else if (testInfo.status === 'passed') {
      Logger.info(`TEST PASSED: ${testInfo.title} (${testInfo.duration}ms)`);
    } else {
      Logger.warn(`TEST ${testInfo.status?.toUpperCase()}: ${testInfo.title}`);
    }
    Logger.divider(`TEST END: ${testInfo.title}`);
  }, { auto: true }],

  /**
   * LoginPage fixture — creates a LoginPage instance for each test.
   */
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  /**
   * AddProductPage fixture — creates an AddProductPage instance for each test.
   */
  addProductPage: async ({ page }, use) => {
    await use(new AddProductPage(page));
  },

  /**
   * ProductDetailsPage fixture — creates a ProductDetailsPage instance for each test.
   */
  productDetailsPage: async ({ page }, use) => {
    await use(new ProductDetailsPage(page));
  },
});

/** Re-export expect for convenience */
export { expect } from '@playwright/test';
