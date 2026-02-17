import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { testData } from '../utils/testData';
import { TestUtils } from '../utils/testUtils';

test.describe('Checkout Flow Tests', () => {
  let homePage: HomePage;
  let productsPage: ProductsPage;
  let cartPage: CartPage;
  let checkoutPage: CheckoutPage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    productsPage = new ProductsPage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);
    
    await homePage.navigateToHome();
  });

  test('TC_23: Verify checkout page is accessible from cart', async () => {
    // Add product to cart
    await homePage.searchProduct(testData.products.laptop);
    await productsPage.clickAddToCartFirstProduct();
    
    await TestUtils.waitFor(500);
    await homePage.clickOnCart();
    
    // Proceed to checkout
    await cartPage.proceedToCheckout();
  });

  test('TC_24: Verify delivery address form', async () => {
    // Add product to cart
    await homePage.searchProduct(testData.products.phone);
    await productsPage.clickAddToCartFirstProduct();
    
    await TestUtils.waitFor(500);
    await homePage.clickOnCart();
    
    // Proceed to checkout
    await cartPage.proceedToCheckout();
    
    // Fill delivery address
    await checkoutPage.fillDeliveryAddress(
      testData.deliveryAddress.firstName,
      testData.deliveryAddress.lastName,
      testData.deliveryAddress.phone,
      testData.deliveryAddress.address,
      testData.deliveryAddress.city,
      testData.deliveryAddress.state,
      testData.deliveryAddress.pinCode
    );
  });

  test('TC_25: Verify payment method selection - Credit Card', async () => {
    // Add product to cart
    await homePage.searchProduct(testData.products.tablet);
    await productsPage.clickAddToCartFirstProduct();
    
    await TestUtils.waitFor(500);
    await homePage.clickOnCart();
    
    // Proceed to checkout
    await cartPage.proceedToCheckout();
    
    // Fill delivery address
    await checkoutPage.fillDeliveryAddress(
      testData.deliveryAddress.firstName,
      testData.deliveryAddress.lastName,
      testData.deliveryAddress.phone,
      testData.deliveryAddress.address,
      testData.deliveryAddress.city,
      testData.deliveryAddress.state,
      testData.deliveryAddress.pinCode
    );
    
    // Select credit card payment
    await checkoutPage.selectPaymentMethod('creditCard');
    await TestUtils.waitFor(300);
  });

  test('TC_26: Verify payment method selection - UPI', async () => {
    // Add product to cart
    await homePage.searchProduct(testData.products.headphones);
    await productsPage.clickAddToCartFirstProduct();
    
    await TestUtils.waitFor(500);
    await homePage.clickOnCart();
    
    // Proceed to checkout
    await cartPage.proceedToCheckout();
    
    // Fill delivery address
    await checkoutPage.fillDeliveryAddress(
      testData.deliveryAddress.firstName,
      testData.deliveryAddress.lastName,
      testData.deliveryAddress.phone,
      testData.deliveryAddress.address,
      testData.deliveryAddress.city,
      testData.deliveryAddress.state,
      testData.deliveryAddress.pinCode
    );
    
    // Select UPI payment
    await checkoutPage.selectPaymentMethod('upi');
    await checkoutPage.fillUPIDetails(testData.paymentDetails.upi.upiId);
    await TestUtils.waitFor(300);
  });

  test('TC_27: Verify credit card details entry', async () => {
    // Add product to cart
    await homePage.searchProduct(testData.products.smartwatch);
    await productsPage.clickAddToCartFirstProduct();
    
    await TestUtils.waitFor(500);
    await homePage.clickOnCart();
    
    // Proceed to checkout
    await cartPage.proceedToCheckout();
    
    // Fill delivery address
    await checkoutPage.fillDeliveryAddress(
      testData.deliveryAddress.firstName,
      testData.deliveryAddress.lastName,
      testData.deliveryAddress.phone,
      testData.deliveryAddress.address,
      testData.deliveryAddress.city,
      testData.deliveryAddress.state,
      testData.deliveryAddress.pinCode
    );
    
    // Select credit card
    await checkoutPage.selectPaymentMethod('creditCard');
    
    // Fill card details
    await checkoutPage.fillCardDetails(
      testData.paymentDetails.creditCard.cardNumber,
      testData.paymentDetails.creditCard.expiryDate,
      testData.paymentDetails.creditCard.cvv
    );
  });

  test('TC_28: Verify order total is displayed', async () => {
    // Add product to cart
    await homePage.searchProduct(testData.products.laptop);
    await productsPage.clickAddToCartFirstProduct();
    
    await TestUtils.waitFor(500);
    await homePage.clickOnCart();
    
    // Proceed to checkout
    await cartPage.proceedToCheckout();
    
    // Verify order total
    const orderTotal = await checkoutPage.getOrderTotal();
    expect(orderTotal).toBeTruthy();
  });

  test('TC_29: Take checkout page screenshot', async () => {
    // Add product to cart
    await homePage.searchProduct(testData.products.phone);
    await productsPage.clickAddToCartFirstProduct();
    
    await TestUtils.waitFor(500);
    await homePage.clickOnCart();
    
    // Proceed to checkout
    await cartPage.proceedToCheckout();
    
    await checkoutPage.takeCheckoutPageScreenshot();
  });
});
