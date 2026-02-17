import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ProductsPage } from '../pages/ProductsPage';
import { ProductDetailsPage } from '../pages/ProductDetailsPage';
import { testData } from '../utils/testData';
import { TestUtils } from '../utils/testUtils';

test.describe('Product Page Tests', () => {
  let homePage: HomePage;
  let productsPage: ProductsPage;
  let productDetailsPage: ProductDetailsPage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    productsPage = new ProductsPage(page);
    productDetailsPage = new ProductDetailsPage(page);
    
    await homePage.navigateToHome();
    await homePage.searchProduct(testData.products.laptop);
  });

  test('TC_06: Verify products are displayed in search results', async () => {
    const productCount = await productsPage.getProductCount();
    expect(productCount).toBeGreaterThan(0);
  });

  test('TC_07: Verify product details are visible', async () => {
    const productName = await productsPage.getFirstProductName();
    const productPrice = await productsPage.getFirstProductPrice();

    expect(productName).toBeTruthy();
    expect(productPrice).toBeTruthy();
  });

  test('TC_08: Verify product filtering by price', async () => {
    await productsPage.filterByPrice(testData.filters.minPrice, testData.filters.maxPrice);
    
    const productCount = await productsPage.getProductCount();
    expect(productCount).toBeGreaterThan(0);
  });

  test('TC_09: Verify sorting functionality', async () => {
    const initialPrice = await productsPage.getFirstProductPrice();
    
    await productsPage.sortByPrice();
    
    const sortedPrice = await productsPage.getFirstProductPrice();
    expect(sortedPrice).toBeTruthy();
  });

  test('TC_10: Click on product and verify details page', async ({ page }) => {
    await productsPage.clickProductByIndex(0);
    
    const isDetailsPageLoaded = await productDetailsPage.isProductDetailsPageLoaded();
    expect(isDetailsPageLoaded).toBe(true);
  });

  test('TC_11: Verify product details on product page', async ({ page }) => {
    await productsPage.clickProductByIndex(0);
    
    const title = await productDetailsPage.getProductTitle();
    const price = await productDetailsPage.getProductPrice();
    const rating = await productDetailsPage.getProductRating();

    expect(title).toBeTruthy();
    expect(price).toBeTruthy();
  });

  test('TC_12: Verify change quantity functionality', async ({ page }) => {
    await productsPage.clickProductByIndex(0);
    
    await productDetailsPage.changeQuantity('2');
    await TestUtils.waitFor(500);
  });

  test('TC_13: Take products page screenshot', async () => {
    await productsPage.takeProductsPageScreenshot();
  });

  test('TC_14: Take product details page screenshot', async () => {
    await productsPage.clickProductByIndex(0);
    await productDetailsPage.takeProductDetailsScreenshot();
  });
});
