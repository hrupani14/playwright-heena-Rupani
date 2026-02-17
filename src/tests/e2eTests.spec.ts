import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ProductsPage } from '../pages/ProductsPage';
import { ProductDetailsPage } from '../pages/ProductDetailsPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { testData } from '../utils/testData';
import { TestUtils } from '../utils/testUtils';

test.describe('End-to-End (E2E) Tests', () => {
  let homePage: HomePage;
  let productsPage: ProductsPage;
  let productDetailsPage: ProductDetailsPage;
  let cartPage: CartPage;
  let checkoutPage: CheckoutPage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    productsPage = new ProductsPage(page);
    productDetailsPage = new ProductDetailsPage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);
  });

  test('TC_30: Complete E2E Flow - Search, Add to Cart, Checkout with Credit Card', async ({ page }) => {
    // Step 1: Navigate to home page
    await homePage.navigateToHome();
    const pageTitle = await homePage.getPageTitle();
    expect(pageTitle).toContain('Flipkart');
    console.log('✓ Step 1: Home page loaded successfully');

    // Step 2: Search for product
    await homePage.searchProduct(testData.products.laptop);
    const isProductsPageLoaded = await productsPage.isProductsPageLoaded();
    expect(isProductsPageLoaded).toBe(true);
    console.log('✓ Step 2: Product search completed');

    // Step 3: Verify products are displayed
    const productCount = await productsPage.getProductCount();
    expect(productCount).toBeGreaterThan(0);
    const firstProductName = await productsPage.getFirstProductName();
    console.log(`✓ Step 3: Found ${productCount} products. First product: ${firstProductName}`);

    // Step 4: Click on first product
    await productsPage.clickProductByIndex(0);
    const isDetailsPageLoaded = await productDetailsPage.isProductDetailsPageLoaded();
    expect(isDetailsPageLoaded).toBe(true);
    console.log('✓ Step 4: Product details page loaded');

    // Step 5: View product details
    const title = await productDetailsPage.getProductTitle();
    const price = await productDetailsPage.getProductPrice();
    expect(title).toBeTruthy();
    expect(price).toBeTruthy();
    console.log(`✓ Step 5: Product Details - Title: ${title}, Price: ${price}`);

    // Step 6: Change quantity
    await productDetailsPage.changeQuantity('2');
    await TestUtils.waitFor(300);
    console.log('✓ Step 6: Quantity changed to 2');

    // Step 7: Add product to cart
    await productDetailsPage.addToCart();
    await TestUtils.waitFor(1000);
    console.log('✓ Step 7: Product added to cart');

    // Step 8: Navigate to cart
    await homePage.clickOnCart();
    const isCartPageLoaded = await cartPage.isCartPageLoaded();
    expect(isCartPageLoaded).toBe(true);
    const cartItemCount = await cartPage.getCartItemCount();
    console.log(`✓ Step 8: Cart page loaded with ${cartItemCount} items`);

    // Step 9: Verify cart total
    const cartTotal = await cartPage.getCartTotal();
    expect(cartTotal).toBeTruthy();
    console.log(`✓ Step 9: Cart total: ${cartTotal}`);

    // Step 10: Apply discount code
    await cartPage.applyDiscountCode(testData.discountCodes.validCode);
    await TestUtils.waitFor(500);
    console.log(`✓ Step 10: Discount code ${testData.discountCodes.validCode} applied`);

    // Step 11: Proceed to checkout
    await cartPage.proceedToCheckout();
    console.log('✓ Step 11: Proceeded to checkout');

    // Step 12: Fill delivery address
    await checkoutPage.fillDeliveryAddress(
      testData.deliveryAddress.firstName,
      testData.deliveryAddress.lastName,
      testData.deliveryAddress.phone,
      testData.deliveryAddress.address,
      testData.deliveryAddress.city,
      testData.deliveryAddress.state,
      testData.deliveryAddress.pinCode
    );
    console.log('✓ Step 12: Delivery address filled');

    // Step 13: Select payment method
    await checkoutPage.selectPaymentMethod('creditCard');
    console.log('✓ Step 13: Credit card payment method selected');

    // Step 14: Fill credit card details
    await checkoutPage.fillCardDetails(
      testData.paymentDetails.creditCard.cardNumber,
      testData.paymentDetails.creditCard.expiryDate,
      testData.paymentDetails.creditCard.cvv
    );
    console.log('✓ Step 14: Credit card details entered');

    // Step 15: Verify order total
    const orderTotal = await checkoutPage.getOrderTotal();
    expect(orderTotal).toBeTruthy();
    console.log(`✓ Step 15: Order total verified: ${orderTotal}`);

    // Step 16: Take final screenshot
    await checkoutPage.takeCheckoutPageScreenshot();
    console.log('✓ Step 16: Checkout page screenshot taken');

    console.log('✓ Complete E2E flow successfully executed!');
  });

  test('TC_31: Complete E2E Flow - Multiple Products, Cart Management, Checkout', async ({ page }) => {
    // Step 1: Navigate to home
    await homePage.navigateToHome();
    console.log('✓ Step 1: Home page loaded');

    // Step 2: Add first product (Laptop)
    await homePage.searchProduct(testData.products.laptop);
    await productsPage.clickAddToCartFirstProduct();
    await TestUtils.waitFor(500);
    console.log('✓ Step 2: First product added to cart');

    // Step 3: Search for second product (Phone)
    await homePage.navigateToHome();
    await homePage.searchProduct(testData.products.phone);
    await productsPage.clickAddToCartFirstProduct();
    await TestUtils.waitFor(500);
    console.log('✓ Step 3: Second product added to cart');

    // Step 4: Navigate to cart
    await homePage.clickOnCart();
    const cartItemCount = await cartPage.getCartItemCount();
    expect(cartItemCount).toBe(2);
    console.log(`✓ Step 4: Cart contains ${cartItemCount} items`);

    // Step 5: Verify cart total
    const cartTotal = await cartPage.getCartTotal();
    expect(cartTotal).toBeTruthy();
    console.log(`✓ Step 5: Cart total: ${cartTotal}`);

    // Step 6: Change quantity of first item
    await cartPage.changeItemQuantity(0, '3');
    await TestUtils.waitFor(300);
    console.log('✓ Step 6: First item quantity changed to 3');

    // Step 7: Proceed to checkout
    await cartPage.proceedToCheckout();
    console.log('✓ Step 7: Proceeded to checkout');

    // Step 8: Fill address
    await checkoutPage.fillDeliveryAddress(
      testData.deliveryAddress.firstName,
      testData.deliveryAddress.lastName,
      testData.deliveryAddress.phone,
      testData.deliveryAddress.address,
      testData.deliveryAddress.city,
      testData.deliveryAddress.state,
      testData.deliveryAddress.pinCode
    );
    console.log('✓ Step 8: Address filled');

    // Step 9: Select UPI payment
    await checkoutPage.selectPaymentMethod('upi');
    await checkoutPage.fillUPIDetails(testData.paymentDetails.upi.upiId);
    console.log('✓ Step 9: UPI payment method selected and details filled');

    console.log('✓ Complete E2E flow with multiple products executed successfully!');
  });

  test('TC_32: E2E Flow - Product Search, Filter, and Purchase', async ({ page }) => {
    // Step 1: Navigate to home
    await homePage.navigateToHome();
    console.log('✓ Step 1: Home page loaded');

    // Step 2: Search for products
    await homePage.searchProduct(testData.products.phone);
    console.log('✓ Step 2: Product search completed');

    // Step 3: Filter by price
    await productsPage.filterByPrice(testData.filters.minPrice, testData.filters.maxPrice);
    console.log(`✓ Step 3: Filtered products by price (₹${testData.filters.minPrice} - ₹${testData.filters.maxPrice})`);

    // Step 4: Verify filtered results
    const productCount = await productsPage.getProductCount();
    expect(productCount).toBeGreaterThan(0);
    console.log(`✓ Step 4: Found ${productCount} products after filtering`);

    // Step 5: Sort by price
    await productsPage.sortByPrice();
    console.log('✓ Step 5: Products sorted by price');

    // Step 6: Click on first product
    await productsPage.clickProductByIndex(0);
    const isDetailsPageLoaded = await productDetailsPage.isProductDetailsPageLoaded();
    expect(isDetailsPageLoaded).toBe(true);
    console.log('✓ Step 6: Product details page loaded');

    // Step 7: Add to cart with quantity
    await productDetailsPage.changeQuantity('2');
    await productDetailsPage.addToCart();
    await TestUtils.waitFor(500);
    console.log('✓ Step 7: Product added to cart with quantity 2');

    // Step 8: Navigate to cart
    await homePage.clickOnCart();
    const cartTotal = await cartPage.getCartTotal();
    console.log(`✓ Step 8: Cart displayed with total: ${cartTotal}`);

    // Step 9: Proceed to checkout
    await cartPage.proceedToCheckout();
    console.log('✓ Step 9: Checkout initiated');

    // Step 10: Complete delivery address
    await checkoutPage.fillDeliveryAddress(
      'Test',
      'User',
      '9999999999',
      '456 Test Street',
      'Mumbai',
      'MH',
      '400001'
    );
    console.log('✓ Step 10: Delivery address completed');

    console.log('✓ Complete E2E search, filter, and purchase flow executed!');
  });
});
