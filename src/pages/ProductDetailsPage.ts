import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { Logger } from '../helpers/Logger';

/**
 * ========================================
 * ProductDetailsPage - Product Verification
 * ========================================
 *
 * Used after product creation to verify
 * the product was published with correct details.
 *
 * Locators:
 *  - Product title (h4)
 *  - Can be extended for price, description, images, etc.
 */
export class ProductDetailsPage extends BasePage {
  // ── Locators ──────────────────────────────────

  /** Product title heading */
  readonly productTitle: Locator;

  constructor(page: Page) {
    super(page);
    this.productTitle = page.locator('h4');
  }

  // ── Assertions ────────────────────────────────

  /**
   * Verify the product title contains the expected text.
   * @param expectedTitle - Expected product name (partial match)
   */
  async verifyProductTitle(expectedTitle: string): Promise<void> {
    Logger.step(`Verifying product title contains: "${expectedTitle}"`);
    await expect(this.productTitle).toContainText(expectedTitle);
    Logger.info('Product title verified successfully');
  }
}
