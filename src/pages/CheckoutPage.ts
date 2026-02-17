import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class CheckoutPage extends BasePage {
  readonly page: Page;

  // Locators
  readonly addressForm = '[data-testid="addressForm"]';
  readonly firstNameInput = 'input[placeholder="First Name"]';
  readonly lastNameInput = 'input[placeholder="Last Name"]';
  readonly phoneInput = 'input[placeholder="Phone Number"]';
  readonly streetAddressInput = 'input[placeholder="Street Address"]';
  readonly cityInput = 'input[placeholder="City"]';
  readonly stateInput = 'input[placeholder="State"]';
  readonly pinCodeInput = 'input[placeholder="PIN Code"]';
  readonly saveAddressButton = 'button:has-text("Save Address")';
  readonly deliveryAddressSection = '[data-testid="deliveryAddress"]';
  readonly paymentMethodSection = '[data-testid="paymentMethod"]';
  readonly creditCardRadio = 'input[value="creditCard"]';
  readonly debitCardRadio = 'input[value="debitCard"]';
  readonly netBankingRadio = 'input[value="netBanking"]';
  readonly upiRadio = 'input[value="upi"]';
  readonly upiIdInput = 'input[placeholder="UPI ID"]';
  readonly cardNumberInput = 'input[placeholder="Card Number"]';
  readonly expiryDateInput = 'input[placeholder="MM/YY"]';
  readonly cvvInput = 'input[placeholder="CVV"]';
  readonly placeOrderButton = 'button:has-text("Place Order")';
  readonly orderSummary = '[data-testid="orderSummary"]';
  readonly orderTotal = '[data-testid="orderTotal"]';

  constructor(page: Page) {
    super(page);
    this.page = page;
  }

  async fillDeliveryAddress(
    firstName: string,
    lastName: string,
    phone: string,
    address: string,
    city: string,
    state: string,
    pinCode: string
  ) {
    await this.fillInput(this.firstNameInput, firstName);
    await this.fillInput(this.lastNameInput, lastName);
    await this.fillInput(this.phoneInput, phone);
    await this.fillInput(this.streetAddressInput, address);
    await this.fillInput(this.cityInput, city);
    await this.fillInput(this.stateInput, state);
    await this.fillInput(this.pinCodeInput, pinCode);
    await this.click(this.saveAddressButton);
    await this.page.waitForTimeout(500);
  }

  async selectPaymentMethod(method: 'creditCard' | 'debitCard' | 'netBanking' | 'upi') {
    switch (method) {
      case 'creditCard':
        await this.click(this.creditCardRadio);
        break;
      case 'debitCard':
        await this.click(this.debitCardRadio);
        break;
      case 'netBanking':
        await this.click(this.netBankingRadio);
        break;
      case 'upi':
        await this.click(this.upiRadio);
        break;
    }
    await this.page.waitForTimeout(300);
  }

  async fillCardDetails(cardNumber: string, expiryDate: string, cvv: string) {
    await this.fillInput(this.cardNumberInput, cardNumber);
    await this.fillInput(this.expiryDateInput, expiryDate);
    await this.fillInput(this.cvvInput, cvv);
  }

  async fillUPIDetails(upiId: string) {
    await this.fillInput(this.upiIdInput, upiId);
  }

  async placeOrder() {
    await this.click(this.placeOrderButton);
    await this.waitForLoadState();
  }

  async getOrderTotal(): Promise<string> {
    return await this.getText(this.orderTotal);
  }

  async isCheckoutPageLoaded(): Promise<boolean> {
    return await this.isVisible(this.addressForm);
  }

  async takeCheckoutPageScreenshot() {
    await this.take_screenshot('checkoutpage');
  }
}
