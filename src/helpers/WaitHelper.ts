import { Page, Locator } from '@playwright/test';
import { Logger } from './Logger';

/**
 * ========================================
 * WaitHelper - Advanced Wait Strategies
 * ========================================
 *
 * Provides custom wait mechanisms beyond Playwright's
 * built-in auto-waiting. Use these for complex scenarios
 * like:
 *  - Waiting for dynamic content to load
 *  - Handling spinners/loaders
 *  - Polling for state changes
 *  - API response-dependent UI updates
 */
export class WaitHelper {
  /**
   * Wait for a loading spinner/overlay to disappear
   * @param page - Playwright Page
   * @param spinnerSelector - CSS selector for the spinner
   * @param timeout - Max wait time in ms
   */
  static async waitForSpinnerToDisappear(
    page: Page,
    spinnerSelector: string = '.loading-spinner, .loader, [class*="loading"]',
    timeout: number = 30000
  ): Promise<void> {
    try {
      const spinner = page.locator(spinnerSelector).first();
      // Only wait if spinner is actually present
      if (await spinner.isVisible({ timeout: 2000 }).catch(() => false)) {
        Logger.debug(`Waiting for spinner to disappear: ${spinnerSelector}`);
        await spinner.waitFor({ state: 'hidden', timeout });
        Logger.debug('Spinner disappeared');
      }
    } catch {
      Logger.debug('No spinner found or already hidden');
    }
  }

  /**
   * Wait for an element's text to change from a specific value
   * Useful for waiting after form submissions
   * @param locator - Playwright Locator
   * @param currentText - The text to wait to change from
   * @param timeout - Max wait time in ms
   */
  static async waitForTextChange(
    locator: Locator,
    currentText: string,
    timeout: number = 10000
  ): Promise<void> {
    const startTime = Date.now();
    while (Date.now() - startTime < timeout) {
      const text = await locator.textContent();
      if (text !== currentText) return;
      await new Promise((r) => setTimeout(r, 250));
    }
    Logger.warn(`Text did not change from "${currentText}" within ${timeout}ms`);
  }

  /**
   * Wait for a specific number of elements to appear
   * @param page - Playwright Page
   * @param selector - CSS selector
   * @param count - Expected number of elements
   * @param timeout - Max wait time in ms
   */
  static async waitForElementCount(
    page: Page,
    selector: string,
    count: number,
    timeout: number = 10000
  ): Promise<void> {
    const startTime = Date.now();
    while (Date.now() - startTime < timeout) {
      const elements = await page.locator(selector).count();
      if (elements >= count) return;
      await new Promise((r) => setTimeout(r, 250));
    }
    Logger.warn(`Expected ${count} elements for "${selector}" — timed out after ${timeout}ms`);
  }

  /**
   * Wait for a specific API response before continuing
   * Useful for form submissions that trigger API calls
   * @param page - Playwright Page
   * @param urlPattern - URL pattern to match (string or RegExp)
   * @param timeout - Max wait time in ms
   */
  static async waitForApiResponse(
    page: Page,
    urlPattern: string | RegExp,
    timeout: number = 15000
  ): Promise<void> {
    Logger.debug(`Waiting for API response: ${urlPattern}`);
    await page.waitForResponse(
      (response) => {
        const url = response.url();
        if (typeof urlPattern === 'string') {
          return url.includes(urlPattern);
        }
        return urlPattern.test(url);
      },
      { timeout }
    );
    Logger.debug('API response received');
  }

  /**
   * Retry an action until it succeeds or times out
   * @param action - Async function to retry
   * @param maxRetries - Maximum number of retries
   * @param delayMs - Delay between retries in ms
   * @param actionName - Description for logging
   */
  static async retryAction(
    action: () => Promise<void>,
    maxRetries: number = 3,
    delayMs: number = 1000,
    actionName: string = 'action'
  ): Promise<void> {
    for (let attempt = 1; attempt <= maxRetries; attempt++) {
      try {
        await action();
        return; // Success
      } catch (error) {
        Logger.warn(`${actionName} — Attempt ${attempt}/${maxRetries} failed`);
        if (attempt === maxRetries) {
          Logger.error(`${actionName} — All ${maxRetries} attempts failed`, error);
          throw error;
        }
        await new Promise((r) => setTimeout(r, delayMs));
      }
    }
  }
}
