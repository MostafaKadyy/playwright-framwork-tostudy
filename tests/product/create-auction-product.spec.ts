/**
 * ========================================
 * Create Auction Product — E2E Test
 * ========================================
 *
 * Tests the full auction product creation flow on Mazaady:
 *  1. Login with valid credentials
 *  2. Navigate to "Add New Product"
 *  3. Complete the multi-step wizard (type, images, category, details, address, pricing)
 *  4. Publish the auction
 *  5. Verify the product details page
 *
 * Prerequisites:
 *  - Valid test user account (qa101@gmail.com)
 *  - Product images available at the specified paths
 *  - Staging environment accessible
 */

import { test, expect } from '../../src/fixtures/test-fixtures';
import {
  PRODUCT_USER,
  AUCTION_PRODUCT,
  PRODUCT_IMAGES,
} from '../../src/data/product.data';

test.describe('Auction Product Creation', () => {
  /**
   * Increase timeout for this test since it involves:
   *  - Login flow
   *  - Multi-step wizard (10 steps)
   *  - Image uploads
   *  - Network-dependent actions
   */
  test.setTimeout(120_000);

  test('should create and publish a Hot Sale auction product', async ({
    page,
    loginPage,
    addProductPage,
    productDetailsPage,
  }) => {
    // ── Step 1: Navigate to homepage & login ─────────────
    await test.step('Login with valid credentials', async () => {
      await page.goto('/');
      await loginPage.login(PRODUCT_USER.email, PRODUCT_USER.password);
    });

    // ── Step 2: Create the auction product ───────────────
    await test.step('Complete product creation wizard', async () => {
      await addProductPage.createAuctionProduct(AUCTION_PRODUCT, PRODUCT_IMAGES);
    });

    // ── Step 3: Verify publish success ───────────────────
    await test.step('Verify auction published successfully', async () => {
      await addProductPage.verifyPublishSuccess();
    });

    // ── Step 4: Navigate to product & verify details ─────
    await test.step('Verify product details page', async () => {
      await addProductPage.goToProductDetails();
      await productDetailsPage.verifyProductTitle(AUCTION_PRODUCT.name);
    });
  });
});
