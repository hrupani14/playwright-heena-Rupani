import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductDetailsPage extends BasePage {
  readonly page: Page;

  // Locators
  readonly productTitle = '[data-testid="productTitle"]';
  readonly productPrice = '[data-testid="productPrice"]';
  readonly productRating = '[data-testid="productRating"]';
  readonly productDescription = '[data-testid="productDescription"]';
  readonly addToCartButton = '[data-testid="addToCart"]';
  readonly buyNowButton = '[data-testid="buyNow"]';
  readonly quantitySelector = '[data-testid="quantitySelector"]';
  readonly productImage = '[data-testid="productImage"]';
  readonly reviewsSection = '[data-testid="reviewsSection"]';
  readonly similarProducts = '[data-testid="similarProducts"]';

  constructor(page: Page) {
    super(page);
    this.page = page;
  }

  async getProductTitle(): Promise<string> {
    return await this.getText(this.productTitle);
  }

  async getProductPrice(): Promise<string> {
    return await this.getText(this.productPrice);
  }

  async getProductRating(): Promise<string> {
    return await this.getText(this.productRating);
  }

  async getProductDescription(): Promise<string> {
    return await this.getText(this.productDescription);
  }

  async addToCart() {
    await this.click(this.addToCartButton);
    await this.page.waitForTimeout(500);
  }

  async buyNow() {
    await this.click(this.buyNowButton);
    await this.waitForLoadState();
  }

  async changeQuantity(quantity: string) {
    await this.click(this.quantitySelector);
    await this.click(`text=${quantity}`);
    await this.page.waitForTimeout(300);
  }

  async isProductDetailsPageLoaded(): Promise<boolean> {
    return await this.isVisible(this.productTitle);
  }

  async scrollToReviews() {
    await this.page.locator(this.reviewsSection).scrollIntoViewIfNeeded();
  }

  async takeProductDetailsScreenshot() {
    await this.take_screenshot('product-details');
  }
}
