import { AuctionProductData } from '../types';

/**
 * ========================================
 * Auction Product Test Data
 * ========================================
 *
 * Test data for the "Create Auction Product" flow.
 * Separated from test logic for maintainability.
 *
 * Usage:
 *   import { AUCTION_PRODUCT, PRODUCT_IMAGES } from '../../src/data/product.data';
 */

// ──────────────────────────────────────────
// Test User (for product creation)
// ──────────────────────────────────────────

export const PRODUCT_USER = {
  email: process.env.PRODUCT_USER_EMAIL || 'qa101@gmail.com',
  password: process.env.PRODUCT_USER_PASSWORD || '123456',
};

// ──────────────────────────────────────────
// Auction Product Data
// ──────────────────────────────────────────

/**
 * Default auction product data for e2e testing.
 * Matches the flow recorded via Playwright Codegen.
 */
export const AUCTION_PRODUCT: AuctionProductData = {
  name: 'name of the product',
  quantity: 20,
  unit: 'Piece',
  description: 'description of the product',
  category: 'new category',
  subCategory: 'new sub category',
  address: {
    name: 'address name',
    country: 'Albania',
    state: 'Berat',
    city: 'Agim',
    addressDetails: 'address details',
  },
  startingBid: 10,
  bidIncrement: 20,
  buyNowValue: 100,
  downPayment: 2,
};

// ──────────────────────────────────────────
// Product Images
// ──────────────────────────────────────────

/**
 * Image file paths for product upload.
 *
 * ⚠️ IMPORTANT: Update these paths to match your local file system,
 *    or place the images inside a `test-data/images/` folder.
 *
 * Example:
 *   const PRODUCT_IMAGES = [
 *     'test-data/images/product-1.jpg',
 *     'test-data/images/product-2.jpg',
 *     'test-data/images/product-3.jpg',
 *   ];
 */
export const PRODUCT_IMAGES: string[] = [
  'WhatsApp Image 2024-05-29 at 08.46.26_9474374d - Copy (2).jpg',
  'WhatsApp Image 2024-05-29 at 08.46.26_9474374d - Copy.jpg',
  'WhatsApp Image 2024-05-29 at 08.46.26_9474374d.jpg',
];
