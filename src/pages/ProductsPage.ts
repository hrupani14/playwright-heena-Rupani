import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductsPage extends BasePage {
  readonly page: Page;

  // Locators
  readonly productCards = '[data-testid="productCard"]';
  readonly productName = '[data-testid="productName"]';
  readonly productPrice = '[data-testid="productPrice"]';
  readonly addToCartButton = '[data-testid="addToCart"]';
  readonly ratingFilter = '[data-testid="ratingFilter"]';
  readonly priceFilter = '[data-testid="priceFilter"]';
  readonly sortDropdown = '[data-testid="sortDropdown"]';
  readonly noProductsMessage = 'text=No products found';
  readonly productCount = '[data-testid="productCount"]';

  constructor(page: Page) {
    super(page);
    this.page = page;
  }

  async getProductCount(): Promise<number> {
    const cards = await this.page.locator(this.productCards).count();
    return cards;
  }

  async getFirstProductName(): Promise<string> {
    return await this.getText(this.productName);
  }

  async getFirstProductPrice(): Promise<string> {
    return await this.getText(this.productPrice);
  }

  async clickAddToCartFirstProduct() {
    // Click the first add to cart button
    const buttons = this.page.locator(this.addToCartButton);
    await buttons.first().click();
    await this.page.waitForTimeout(500);
  }

  async clickProductByIndex(index: number) {
    const cards = this.page.locator(this.productCards);
    await cards.nth(index).click();
    await this.waitForLoadState();
  }

  async filterByRating(rating: string) {
    await this.click(this.ratingFilter);
    await this.page.click(`text=${rating}`);
    await this.waitForLoadState();
  }

  async filterByPrice(minPrice: string, maxPrice: string) {
    // This would depend on UI implementation
    // Adjust selectors based on actual UI
    const minInput = 'input[placeholder="Min Price"]';
    const maxInput = 'input[placeholder="Max Price"]';
    
    await this.fillInput(minInput, minPrice);
    await this.fillInput(maxInput, maxPrice);
    await this.click('button:has-text("Apply")');
    await this.waitForLoadState();
  }

  async sortByPrice() {
    await this.click(this.sortDropdown);
    await this.click('text=Price -- Low to High');
    await this.waitForLoadState();
  }

  async isProductsPageLoaded(): Promise<boolean> {
    return await this.isVisible(this.productCards);
  }

  async takeProductsPageScreenshot() {
    await this.take_screenshot('productspage');
  }
}
