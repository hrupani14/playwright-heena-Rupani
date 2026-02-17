import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {
  readonly page: Page;

  // Locators
  readonly cartItems = '[data-testid="cartItem"]';
  readonly cartItemPrice = '[data-testid="cartItemPrice"]';
  readonly cartItemQuantity = '[data-testid="cartItemQuantity"]';
  readonly removeButton = '[data-testid="removeItem"]';
  readonly continueShoppingButton = '[data-testid="continueShopping"]';
  readonly proceedToCheckoutButton = '[data-testid="proceedToCheckout"]';
  readonly cartTotal = '[data-testid="cartTotal"]';
  readonly discountInput = '[data-testid="discountCode"]';
  readonly applyDiscountButton = '[data-testid="applyDiscount"]';
  readonly emptyCartMessage = 'text=Your cart is empty';
  readonly saveForLaterButton = '[data-testid="saveForLater"]';

  constructor(page: Page) {
    super(page);
    this.page = page;
  }

  async getCartItemCount(): Promise<number> {
    const items = await this.page.locator(this.cartItems).count();
    return items;
  }

  async getCartTotal(): Promise<string> {
    return await this.getText(this.cartTotal);
  }

  async removeItemFromCart(index: number = 0) {
    const removeButtons = this.page.locator(this.removeButton);
    await removeButtons.nth(index).click();
    await this.page.waitForTimeout(500);
  }

  async proceedToCheckout() {
    await this.click(this.proceedToCheckoutButton);
    await this.waitForLoadState();
  }

  async continueShopping() {
    await this.click(this.continueShoppingButton);
    await this.waitForLoadState();
  }

  async applyDiscountCode(code: string) {
    await this.fillInput(this.discountInput, code);
    await this.click(this.applyDiscountButton);
    await this.page.waitForTimeout(1000);
  }

  async isCartEmpty(): Promise<boolean> {
    return await this.isVisible(this.emptyCartMessage);
  }

  async isCartPageLoaded(): Promise<boolean> {
    return await this.isVisible(this.cartItems) || await this.isVisible(this.emptyCartMessage);
  }

  async changeItemQuantity(index: number, quantity: string) {
    const quantitySelectors = this.page.locator(this.cartItemQuantity);
    await quantitySelectors.nth(index).click();
    await this.click(`text=${quantity}`);
    await this.page.waitForTimeout(300);
  }

  async takeCartPageScreenshot() {
    await this.take_screenshot('cartpage');
  }
}
