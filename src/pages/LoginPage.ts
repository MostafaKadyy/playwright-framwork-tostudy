import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { Logger } from '../helpers/Logger';

/**
 * ========================================
 * LoginPage - Authentication Flow
 * ========================================
 *
 * Handles:
 *  - Cookie consent / "Allow" dialog
 *  - Email + Password login
 *  - Post-login verification
 *
 * Locators follow Playwright best practices:
 *  - getByRole() preferred over CSS selectors
 *  - Accessible names used for reliable matching
 */
export class LoginPage extends BasePage {
  // ── Locators ──────────────────────────────────

  /** "Log in" button on the homepage (opens login form) */
  readonly loginButton: Locator;

  /** Cookie consent "Allow" button */
  readonly allowCookiesButton: Locator;

  /** Email input field */
  readonly emailInput: Locator;

  /** Password input field */
  readonly passwordInput: Locator;

  /** Submit login button (inside the login form) */
  readonly submitLoginButton: Locator;

  /** User avatar button — visible after successful login */
  readonly userAvatarButton: Locator;

  constructor(page: Page) {
    super(page);

    this.loginButton = page.getByRole('button', { name: 'Log in' });
    this.allowCookiesButton = page.getByRole('button', { name: 'Allow', exact: true });
    this.emailInput = page.getByRole('textbox', { name: 'Email' });
    this.passwordInput = page.getByRole('textbox', { name: 'Password' });
    this.submitLoginButton = page.getByRole('button', { name: 'Log in' });
    this.userAvatarButton = page.getByRole('button', { name: 't', exact: true });
  }

  // ── Actions ───────────────────────────────────

  /**
   * Open the login form from the homepage.
   * Clicks "Log in" and handles the cookie consent dialog if it appears.
   */
  async openLoginForm(): Promise<void> {
    Logger.step('Opening login form');
    await this.click(this.loginButton);

    // Handle cookie consent dialog (may or may not appear)
    try {
      await this.allowCookiesButton.click({ timeout: 5000 });
      Logger.info('Cookie consent accepted');
    } catch {
      Logger.info('No cookie consent dialog — skipping');
    }
  }

  /**
   * Fill in email and password, then submit the login form.
   * @param email - User email address
   * @param password - User password
   */
  async submitCredentials(email: string, password: string): Promise<void> {
    Logger.step(`Logging in as: ${email}`);

    await this.fill(this.emailInput, email);
    await this.fill(this.passwordInput, password);
    await this.submitLoginButton.click();
  }

  /**
   * Full login flow: open form → fill credentials → submit → verify.
   * This is the primary method tests should use.
   * @param email - User email address
   * @param password - User password
   */
  async login(email: string, password: string): Promise<void> {
    await this.openLoginForm();
    await this.submitCredentials(email, password);
    await this.verifyLoginSuccess();
  }

  // ── Assertions ────────────────────────────────

  /**
   * Verify that login was successful by checking for the user avatar button.
   */
  async verifyLoginSuccess(): Promise<void> {
    Logger.step('Verifying successful login');
    await expect(this.userAvatarButton).toBeVisible({ timeout: 15000 });
    Logger.info('Login verified — user avatar is visible');
  }
}
