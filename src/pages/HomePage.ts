import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  readonly page: Page;

  // Locators
  readonly searchBox = 'input[name="q"]';
  readonly searchButton = 'button[type="submit"]';
  readonly loginButton = 'button:has-text("Login")';
  readonly profileDropdown = '[data-testid="profile-dropdown"]';
  readonly cartIcon = '[data-testid="basket-icon"]';
  readonly categoryLinks = 'a.nav-link';

  constructor(page: Page) {
    super(page);
    this.page = page;
  }

  async navigateToHome() {
    await this.page.goto('/');
    await this.waitForLoadState();
  }

  async searchProduct(productName: string) {
    await this.fillInput(this.searchBox, productName);
    await this.click(this.searchButton);
    await this.waitForLoadState();
  }

  async getPageTitle(): Promise<string> {
    return await this.page.title();
  }

  async isHomePageLoaded(): Promise<boolean> {
    return await this.isVisible(this.searchBox);
  }

  async clickOnCart() {
    await this.click(this.cartIcon);
    await this.waitForLoadState();
  }

  async clickOnLogin() {
    await this.click(this.loginButton);
    await this.waitForLoadState();
  }

  async takeHomePageScreenshot() {
    await this.take_screenshot('homepage');
  }
}
