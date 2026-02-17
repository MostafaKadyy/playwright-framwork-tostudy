import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { Logger } from '../helpers/Logger';
import { AuctionProductData, ProductAddress } from '../types';

/**
 * ========================================
 * AddProductPage - Auction Product Creation
 * ========================================
 *
 * Handles the full multi-step product creation wizard:
 *  Step 1: Select product type (Auction → Hot Sale)
 *  Step 2: Select listing type (Single Product)
 *  Step 3: Upload images
 *  Step 4: Select category
 *  Step 5: Select sub-category
 *  Step 6: Fill product details (name, qty, unit, description)
 *  Step 7: Add shipping address
 *  Step 8: Review & confirm description
 *  Step 9: Set pricing (Buy Now, Starting Bid, Bid Increment, Down Payment)
 *  Step 10: Publish
 *
 * Design Notes:
 *  - Each step is a separate method for maintainability
 *  - The `createAuctionProduct()` method orchestrates the full flow
 *  - Uses data objects to decouple test data from page interactions
 */
export class AddProductPage extends BasePage {
  // ── Common Locators ───────────────────────────

  /** "Add New Product" link — entry point */
  readonly addNewProductLink: Locator;

  /** Next button — used to advance through wizard steps */
  readonly nextButton: Locator;

  /** Publish button — final step */
  readonly publishButton: Locator;

  // ── Step 1: Product Type ──────────────────────

  /** "Auctions" radio option */
  readonly auctionRadio: Locator;

  /** "Hot Sale" radio option */
  readonly hotSaleRadio: Locator;

  // ── Step 2: Listing Type ──────────────────────

  /** "Single Product" radio option */
  readonly singleProductRadio: Locator;

  // ── Step 3: Image Upload ──────────────────────

  /** File upload input(s) */
  readonly fileUploader: Locator;

  // ── Step 4–5: Category Selection ──────────────

  // Categories and sub-categories are selected dynamically

  // ── Step 6: Product Details ───────────────────

  readonly auctionNameInput: Locator;
  readonly quantityInput: Locator;
  readonly unitDropdown: Locator;
  readonly descriptionInput: Locator;

  // ── Step 7: Address ───────────────────────────

  readonly addNewAddressButton: Locator;
  readonly addressNameInput: Locator;
  readonly countryDropdown: Locator;
  readonly cityDropdown: Locator;
  readonly addressInput: Locator;
  readonly confirmAddressButton: Locator;

  // ── Step 9: Pricing ───────────────────────────

  readonly buyNowValueInput: Locator;
  readonly startingBidInput: Locator;
  readonly bidIncrementInput: Locator;
  readonly downPaymentInput: Locator;

  // ── Success ───────────────────────────────────

  readonly successHeading: Locator;
  readonly showProductButton: Locator;

  constructor(page: Page) {
    super(page);

    // Common
    this.addNewProductLink = page.getByRole('link', { name: 'Add New Product' });
    this.nextButton = page.getByRole('button', { name: 'next' });
    this.publishButton = page.getByRole('button', { name: 'Publish' });

    // Step 1: Product type
    this.auctionRadio = page.getByRole('radio', { name: 'Auctions Sell your products' });
    this.hotSaleRadio = page.getByRole('radio', { name: 'Hot Sale Sell your product by' });

    // Step 2: Listing type
    this.singleProductRadio = page.getByRole('radio', { name: 'Single Product Selling a' });

    // Step 3: Images
    this.fileUploader = page.getByRole('button', { name: 'File Uploader' }).first();

    // Step 6: Product details
    this.auctionNameInput = page.getByRole('textbox', { name: 'Auction Name' });
    this.quantityInput = page.getByRole('spinbutton', { name: 'Quantity' });
    this.unitDropdown = page.getByRole('combobox', { name: 'Unit' });
    this.descriptionInput = page.getByRole('textbox').nth(1);

    // Step 7: Address
    this.addNewAddressButton = page.getByRole('button', { name: 'Add New Address' });
    this.addressNameInput = page.getByRole('textbox', { name: 'Address Name' });
    this.countryDropdown = page.getByRole('combobox', { name: 'Country' });
    this.cityDropdown = page.getByRole('combobox', { name: 'City' });
    this.addressInput = page.getByRole('textbox', { name: 'Address', exact: true });
    this.confirmAddressButton = page.getByRole('button', { name: 'Confirm' });

    // Step 9: Pricing
    this.buyNowValueInput = page.getByRole('spinbutton', { name: 'Buy Now Value ( Optional )' });
    this.startingBidInput = page.getByRole('spinbutton', { name: 'Starting Bid Value' });
    this.bidIncrementInput = page.getByRole('spinbutton', { name: 'Bid Increment Value (' });
    this.downPaymentInput = page.getByRole('spinbutton', { name: 'Down Payment ( Optional )' });

    // Success
    this.successHeading = page.getByRole('heading', { name: 'Auction Published Successfully' });
    this.showProductButton = page.getByRole('button', { name: 'Show Product' });
  }

  // ── Step Methods ──────────────────────────────

  /**
   * Navigate to the "Add New Product" page.
   */
  async navigateToAddProduct(): Promise<void> {
    Logger.step('Navigating to Add New Product');
    await this.click(this.addNewProductLink);
  }

  /**
   * Step 1: Select product type → Auction → Hot Sale
   */
  async selectProductType(): Promise<void> {
    Logger.step('Step 1: Selecting product type — Hot Sale Auction');
    await this.auctionRadio.check();
    await this.hotSaleRadio.check();
    await this.click(this.nextButton);
  }

  /**
   * Step 2: Select listing type → Single Product
   */
  async selectListingType(): Promise<void> {
    Logger.step('Step 2: Selecting listing type — Single Product');
    await this.singleProductRadio.check();
    await this.click(this.nextButton);
  }

  /**
   * Step 3: Upload product images.
   * @param imagePaths - Array of file paths to upload
   */
  async uploadImages(imagePaths: string[]): Promise<void> {
    Logger.step(`Step 3: Uploading ${imagePaths.length} image(s)`);
    await this.fileUploader.setInputFiles(imagePaths);

    // Wait briefly for uploads to process
    await this.page.waitForTimeout(2000);
    await this.click(this.nextButton);
  }

  /**
   * Step 4: Select a main category by its visible text.
   * @param categoryName - Category name text (e.g., 'new category')
   */
  async selectCategory(categoryName: string): Promise<void> {
    Logger.step(`Step 4: Selecting category — "${categoryName}"`);
    await this.page.getByRole('main').getByText(categoryName).click();
    await this.click(this.nextButton);
  }

  /**
   * Step 5: Select a sub-category by its visible text.
   * @param subCategoryName - Sub-category name text (e.g., 'new sub category')
   */
  async selectSubCategory(subCategoryName: string): Promise<void> {
    Logger.step(`Step 5: Selecting sub-category — "${subCategoryName}"`);
    await this.page.locator('div').filter({ hasText: subCategoryName }).nth(5).click();
    await this.click(this.nextButton);
  }

  /**
   * Step 6: Fill in product details — name, quantity, unit, description.
   * @param data - Auction product data object
   */
  async fillProductDetails(data: AuctionProductData): Promise<void> {
    Logger.step('Step 6: Filling product details');

    await this.fill(this.auctionNameInput, data.name);
    Logger.info(`Product name: ${data.name}`);

    await this.fill(this.quantityInput, data.quantity.toString());
    Logger.info(`Quantity: ${data.quantity}`);

    // Select unit from dropdown
    await this.unitDropdown.click();
    await this.page.getByRole('option', { name: data.unit }).click();
    Logger.info(`Unit: ${data.unit}`);

    await this.fill(this.descriptionInput, data.description);
    Logger.info(`Description: ${data.description}`);
  }

  /**
   * Step 7: Add a shipping address.
   * @param address - Address data object
   */
  async addShippingAddress(address: ProductAddress): Promise<void> {
    Logger.step('Step 7: Adding shipping address');

    await this.click(this.addNewAddressButton);

    await this.fill(this.addressNameInput, address.name);
    Logger.info(`Address name: ${address.name}`);

    // Select country
    await this.countryDropdown.click();
    await this.page.getByRole('option', { name: address.country }).click();
    Logger.info(`Country: ${address.country}`);

    // Select state/region
    if (address.state) {
      await this.page.getByText(address.state).click();
      Logger.info(`State: ${address.state}`);
    }

    // Select city
    await this.cityDropdown.click();
    await this.page.getByRole('option', { name: address.city }).click();
    Logger.info(`City: ${address.city}`);

    // Fill address details
    await this.fill(this.addressInput, address.addressDetails);
    Logger.info(`Address: ${address.addressDetails}`);

    await this.click(this.confirmAddressButton);

    // Select the newly added address (second radio button)
    await this.page.getByRole('radio').nth(1).check();

    await this.click(this.nextButton);
  }

  /**
   * Step 8: Confirm description review.
   * Simply advances past the description review step.
   */
  async confirmDescription(): Promise<void> {
    Logger.step('Step 8: Confirming description review');
    await this.click(this.nextButton);
  }

  /**
   * Step 9: Set pricing details for the auction.
   * @param data - Auction product data containing pricing info
   */
  async setPricing(data: AuctionProductData): Promise<void> {
    Logger.step('Step 9: Setting pricing details');

    if (data.buyNowValue) {
      await this.fill(this.buyNowValueInput, data.buyNowValue.toString());
      Logger.info(`Buy Now Value: ${data.buyNowValue}`);
    }

    await this.fill(this.startingBidInput, data.startingBid.toString());
    Logger.info(`Starting Bid: ${data.startingBid}`);

    await this.fill(this.bidIncrementInput, data.bidIncrement.toString());
    Logger.info(`Bid Increment: ${data.bidIncrement}`);

    if (data.downPayment) {
      await this.fill(this.downPaymentInput, data.downPayment.toString());
      Logger.info(`Down Payment: ${data.downPayment}`);
    }
  }

  /**
   * Step 10: Publish the auction.
   */
  async publish(): Promise<void> {
    Logger.step('Step 10: Publishing auction');
    await this.click(this.publishButton);
  }

  // ── Full Flow ─────────────────────────────────

  /**
   * Complete auction product creation — from navigation to publish.
   * Orchestrates all steps in sequence.
   *
   * @param data - Full auction product data
   * @param imagePaths - Array of image file paths to upload
   */
  async createAuctionProduct(data: AuctionProductData, imagePaths: string[]): Promise<void> {
    Logger.divider('CREATE AUCTION PRODUCT');

    await this.navigateToAddProduct();
    await this.selectProductType();
    await this.selectListingType();
    await this.uploadImages(imagePaths);
    await this.selectCategory(data.category);
    await this.selectSubCategory(data.subCategory);
    await this.fillProductDetails(data);
    await this.addShippingAddress(data.address);
    await this.confirmDescription();
    await this.setPricing(data);
    await this.publish();

    Logger.divider('AUCTION PRODUCT CREATED');
  }

  // ── Assertions ────────────────────────────────

  /**
   * Verify the auction was published successfully.
   */
  async verifyPublishSuccess(): Promise<void> {
    Logger.step('Verifying auction published successfully');
    await expect(this.successHeading).toBeVisible({ timeout: 15000 });
    Logger.info('Success heading is visible');
  }

  /**
   * Click "Show Product" to navigate to the product details page.
   */
  async goToProductDetails(): Promise<void> {
    Logger.step('Navigating to product details');
    await this.click(this.showProductButton);
  }
}
