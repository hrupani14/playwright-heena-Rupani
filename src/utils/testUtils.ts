import { Page, expect } from '@playwright/test';

export class TestUtils {
  /**
   * Wait for a specific timeout
   */
  static async waitFor(milliseconds: number) {
    return new Promise(resolve => setTimeout(resolve, milliseconds));
  }

  /**
   * Get current date in a specific format
   */
  static getCurrentDate(): string {
    const today = new Date();
    return today.toISOString().split('T')[0];
  }

  /**
   * Generate random string for unique identifiers
   */
  static generateRandomString(length: number = 8): string {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  }

  /**
   * Verify if element is visible on page
   */
  static async isElementVisible(page: Page, selector: string): Promise<boolean> {
    try {
      return await page.isVisible(selector);
    } catch {
      return false;
    }
  }

  /**
   * Handle alerts/dialogs
   */
  static async handleAlert(page: Page, action: 'accept' | 'dismiss' = 'accept') {
    page.once('dialog', dialog => {
      if (action === 'accept') {
        dialog.accept();
      } else {
        dialog.dismiss();
      }
    });
  }

  /**
   * Take screenshot with timestamp
   */
  static async takeScreenshot(page: Page, name: string) {
    const timestamp = new Date().getTime();
    await page.screenshot({
      path: `./test-results/screenshots/${name}_${timestamp}.png`
    });
  }

  /**
   * Extract numbers from text
   */
  static extractNumbers(text: string): number[] {
    const numbers = text.match(/\d+/g);
    return numbers ? numbers.map(Number) : [];
  }

  /**
   * Extract price from text (handles ₹ symbol)
   */
  static extractPrice(text: string): number {
    const priceMatch = text.match(/[\d,]+\.?\d*/);
    if (priceMatch) {
      return parseFloat(priceMatch[0].replace(/,/g, ''));
    }
    return 0;
  }

  /**
   * Verify HTTP response status
   */
  static async verifyResponseStatus(page: Page, url: string, expectedStatus: number) {
    const response = await page.goto(url);
    expect(response?.status()).toBe(expectedStatus);
  }

  /**
   * Get all text from multiple elements
   */
  static async getMultipleElementsText(page: Page, selector: string): Promise<string[]> {
    const elements = await page.locator(selector).all();
    const texts: string[] = [];
    for (const element of elements) {
      const text = await element.textContent();
      if (text) {
        texts.push(text.trim());
      }
    }
    return texts;
  }

  /**
   * Wait for element to be in DOM and visible
   */
  static async waitForElementReady(page: Page, selector: string, timeout: number = 5000) {
    await page.waitForSelector(selector, { state: 'visible', timeout });
  }

  /**
   * Scroll to element
   */
  static async scrollToElement(page: Page, selector: string) {
    await page.locator(selector).scrollIntoViewIfNeeded();
  }

  /**
   * Check if element has specific class
   */
  static async hasClass(page: Page, selector: string, className: string): Promise<boolean> {
    const element = page.locator(selector);
    const classes = await element.getAttribute('class');
    return classes ? classes.includes(className) : false;
  }

  /**
   * Get attribute value
   */
  static async getAttribute(page: Page, selector: string, attribute: string): Promise<string | null> {
    return await page.locator(selector).getAttribute(attribute);
  }

  /**
   * Switch between browser tabs
   */
  static async switchToNewTab(page: Page) {
    const [newPage] = await Promise.all([
      page.context().waitForEvent('page'),
      page.click('a[target="_blank"]'), // Adjust selector as needed
    ]);
    return newPage;
  }

  /**
   * Fill form fields
   */
  static async fillForm(page: Page, formData: { [key: string]: { selector: string; value: string } }) {
    for (const [, data] of Object.entries(formData)) {
      await page.fill(data.selector, data.value);
    }
  }
}
