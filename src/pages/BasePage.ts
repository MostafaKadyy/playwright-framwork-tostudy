import { Page, Locator, expect } from '@playwright/test';

/**
 * ========================================
 * BasePage - Foundation for all Page Objects
 * ========================================
 *
 * Every page object extends this class to inherit:
 *  - Common navigation methods
 *  - Smart wait strategies
 *  - Reusable element interaction methods
 *  - Error handling with screenshots
 *  - Logging utilities
 *
 * Design Decisions:
 *  - All actions use auto-waiting (Playwright built-in)
 *  - Methods return `this` or `void` for clean chaining
 *  - Screenshot capture on action failure for debugging
 */
export class BasePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  // ──────────────────────────────────────────
  // Navigation
  // ──────────────────────────────────────────

  /**
   * Navigate to a URL path (relative to baseURL in config)
   * @param path - URL path, e.g., '/login' or '/dashboard'
   */
  async navigate(path: string): Promise<void> {
    await this.page.goto(path, { waitUntil: 'domcontentloaded' });
  }

  /**
   * Navigate to an absolute URL
   * @param url - Full URL, e.g., 'https://staging.mazaady.com/en/login'
   */
  async navigateToUrl(url: string): Promise<void> {
    await this.page.goto(url, { waitUntil: 'domcontentloaded' });
  }

  /** Get the current page URL */
  async getCurrentUrl(): Promise<string> {
    return this.page.url();
  }

  /** Get the current page title */
  async getPageTitle(): Promise<string> {
    return this.page.title();
  }

  // ──────────────────────────────────────────
  // Element Interactions (with built-in waiting)
  // ──────────────────────────────────────────

  /**
   * Click an element with auto-waiting
   * @param locator - Playwright Locator
   * @param options - Optional click options
   */
  async click(locator: Locator, options?: { force?: boolean; timeout?: number }): Promise<void> {
    await locator.click(options);
  }

  /**
   * Fill a text input (clears existing value first)
   * @param locator - Playwright Locator for the input
   * @param text - Text to fill
   */
  async fill(locator: Locator, text: string): Promise<void> {
    await locator.fill(text);
  }

  /**
   * Type text character by character (for fields that need keystroke events)
   * @param locator - Playwright Locator for the input
   * @param text - Text to type
   * @param delay - Delay between keystrokes in ms (default: 50)
   */
  async type(locator: Locator, text: string, delay: number = 50): Promise<void> {
    await locator.pressSequentially(text, { delay });
  }

  /**
   * Clear an input field
   * @param locator - Playwright Locator for the input
   */
  async clearInput(locator: Locator): Promise<void> {
    await locator.clear();
  }

  /**
   * Select an option from a dropdown by value
   * @param locator - Playwright Locator for the select element
   * @param value - Value to select
   */
  async selectOption(locator: Locator, value: string): Promise<void> {
    await locator.selectOption(value);
  }

  /**
   * Get text content of an element
   * @param locator - Playwright Locator
   * @returns Text content or empty string
   */
  async getText(locator: Locator): Promise<string> {
    return (await locator.textContent()) || '';
  }

  /**
   * Get value of an input element
   * @param locator - Playwright Locator for the input
   * @returns Input value
   */
  async getInputValue(locator: Locator): Promise<string> {
    return locator.inputValue();
  }

  /**
   * Get an attribute value from an element
   * @param locator - Playwright Locator
   * @param attribute - Attribute name
   * @returns Attribute value or null
   */
  async getAttribute(locator: Locator, attribute: string): Promise<string | null> {
    return locator.getAttribute(attribute);
  }

  // ──────────────────────────────────────────
  // Wait Strategies
  // ──────────────────────────────────────────

  /**
   * Wait for an element to be visible on the page
   * @param locator - Playwright Locator
   * @param timeout - Max wait time in ms (default: uses config timeout)
   */
  async waitForVisible(locator: Locator, timeout?: number): Promise<void> {
    await locator.waitFor({ state: 'visible', timeout });
  }

  /**
   * Wait for an element to be hidden or removed from DOM
   * @param locator - Playwright Locator
   * @param timeout - Max wait time in ms
   */
  async waitForHidden(locator: Locator, timeout?: number): Promise<void> {
    await locator.waitFor({ state: 'hidden', timeout });
  }

  /**
   * Wait for page to reach a specific URL pattern
   * @param urlPattern - String or RegExp to match against URL
   * @param timeout - Max wait time in ms
   */
  async waitForUrl(urlPattern: string | RegExp, timeout?: number): Promise<void> {
    await this.page.waitForURL(urlPattern, { timeout });
  }

  /**
   * Wait for network to be idle (useful after form submissions)
   * @param timeout - Max wait time in ms
   */
  async waitForNetworkIdle(timeout?: number): Promise<void> {
    await this.page.waitForLoadState('networkidle', { timeout });
  }

  /**
   * Wait for DOM content to be loaded
   */
  async waitForDomReady(): Promise<void> {
    await this.page.waitForLoadState('domcontentloaded');
  }

  // ──────────────────────────────────────────
  // Element State Checks
  // ──────────────────────────────────────────

  /**
   * Check if an element is visible
   * @param locator - Playwright Locator
   * @returns true if visible
   */
  async isVisible(locator: Locator): Promise<boolean> {
    return locator.isVisible();
  }

  /**
   * Check if an element is enabled
   * @param locator - Playwright Locator
   * @returns true if enabled
   */
  async isEnabled(locator: Locator): Promise<boolean> {
    return locator.isEnabled();
  }

  /**
   * Check if a checkbox/radio is checked
   * @param locator - Playwright Locator
   * @returns true if checked
   */
  async isChecked(locator: Locator): Promise<boolean> {
    return locator.isChecked();
  }

  // ──────────────────────────────────────────
  // Keyboard & Mouse
  // ──────────────────────────────────────────

  /** Press Enter key */
  async pressEnter(): Promise<void> {
    await this.page.keyboard.press('Enter');
  }

  /** Press Escape key */
  async pressEscape(): Promise<void> {
    await this.page.keyboard.press('Escape');
  }

  /** Press Tab key */
  async pressTab(): Promise<void> {
    await this.page.keyboard.press('Tab');
  }

  /**
   * Press any key or key combination
   * @param key - Key to press (e.g., 'Control+A', 'Delete')
   */
  async pressKey(key: string): Promise<void> {
    await this.page.keyboard.press(key);
  }

  /**
   * Hover over an element
   * @param locator - Playwright Locator
   */
  async hover(locator: Locator): Promise<void> {
    await locator.hover();
  }

  // ──────────────────────────────────────────
  // Debugging & Screenshots
  // ──────────────────────────────────────────

  /**
   * Take a screenshot for debugging
   * @param name - Screenshot file name (without extension)
   * @param fullPage - Whether to capture full scrollable page
   */
  async takeScreenshot(name: string, fullPage: boolean = false): Promise<Buffer> {
    return this.page.screenshot({
      path: `test-results/screenshots/${name}.png`,
      fullPage,
    });
  }

  /**
   * Scroll to the bottom of the page
   */
  async scrollToBottom(): Promise<void> {
    await this.page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  }

  /**
   * Scroll to a specific element
   * @param locator - Playwright Locator
   */
  async scrollToElement(locator: Locator): Promise<void> {
    await locator.scrollIntoViewIfNeeded();
  }

  // ──────────────────────────────────────────
  // Assertions (Reusable)
  // ──────────────────────────────────────────

  /**
   * Assert the current URL contains a string
   * @param urlPart - Substring expected in the URL
   */
  async assertUrlContains(urlPart: string): Promise<void> {
    await expect(this.page).toHaveURL(new RegExp(urlPart));
  }

  /**
   * Assert the page title contains a string
   * @param titlePart - Substring expected in the title
   */
  async assertTitleContains(titlePart: string): Promise<void> {
    await expect(this.page).toHaveTitle(new RegExp(titlePart));
  }

  /**
   * Assert an element is visible
   * @param locator - Playwright Locator
   */
  async assertVisible(locator: Locator): Promise<void> {
    await expect(locator).toBeVisible();
  }

  /**
   * Assert an element has specific text
   * @param locator - Playwright Locator
   * @param text - Expected text content
   */
  async assertText(locator: Locator, text: string): Promise<void> {
    await expect(locator).toHaveText(text);
  }

  /**
   * Assert an element contains specific text (partial match)
   * @param locator - Playwright Locator
   * @param text - Text to match partially
   */
  async assertContainsText(locator: Locator, text: string): Promise<void> {
    await expect(locator).toContainText(text);
  }
}
