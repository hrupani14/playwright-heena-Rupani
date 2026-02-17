import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  readonly page: Page;

  // Locators
  readonly emailInput = 'input[type="email"]';
  readonly phoneInput = 'input[type="tel"]';
  readonly passwordInput = 'input[type="password"]';
  readonly loginButton = 'button:has-text("Login")';
  readonly continueButton = 'button:has-text("Continue")';
  readonly newAccountTab = 'button:has-text("New to Flipkart?")';
  readonly signupButton = 'button:has-text("Signup")';
  readonly firstNameInput = 'input[placeholder="First Name"]';
  readonly lastNameInput = 'input[placeholder="Last Name"]';

  constructor(page: Page) {
    super(page);
    this.page = page;
  }

  async login(email: string, password: string) {
    await this.fillInput(this.emailInput, email);
    await this.click(this.continueButton);
    await this.page.waitForTimeout(1000);
    await this.fillInput(this.passwordInput, password);
    await this.click(this.loginButton);
    await this.waitForLoadState();
  }

  async loginWithPhone(phoneNumber: string, password: string) {
    await this.fillInput(this.phoneInput, phoneNumber);
    await this.click(this.continueButton);
    await this.page.waitForTimeout(1000);
    await this.fillInput(this.passwordInput, password);
    await this.click(this.loginButton);
    await this.waitForLoadState();
  }

  async isLoginPageLoaded(): Promise<boolean> {
    return await this.isVisible(this.emailInput) || await this.isVisible(this.phoneInput);
  }

  async takeLoginPageScreenshot() {
    await this.take_screenshot('loginpage');
  }
}
