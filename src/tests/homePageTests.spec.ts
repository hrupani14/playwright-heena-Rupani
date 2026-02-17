import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ProductsPage } from '../pages/ProductsPage';
import { testData } from '../utils/testData';

test.describe('Home Page Tests', () => {
  let homePage: HomePage;
  let productsPage: ProductsPage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    productsPage = new ProductsPage(page);
    await homePage.navigateToHome();
  });

  test('TC_01: Verify Home Page is loaded successfully', async () => {
    const pageTitle = await homePage.getPageTitle();
    expect(pageTitle).toContain('Flipkart');
  });

  test('TC_02: Verify search functionality', async () => {
    await homePage.searchProduct(testData.products.laptop);
    
    const isProductsPageLoaded = await productsPage.isProductsPageLoaded();
    expect(isProductsPageLoaded).toBe(true);
  });

  test('TC_03: Verify search with multiple keywords', async ({ page }) => {
    const productKeywords = [
      testData.products.phone,
      testData.products.headphones,
      testData.products.tablet
    ];

    for (const keyword of productKeywords) {
      await homePage.navigateToHome();
      await homePage.searchProduct(keyword);
      
      const productCount = await productsPage.getProductCount();
      expect(productCount).toBeGreaterThan(0);
    }
  });

  test('TC_04: Verify home page elements are visible', async () => {
    const searchBoxVisible = await homePage.isHomePageLoaded();
    expect(searchBoxVisible).toBe(true);
  });

  test('TC_05: Take homepage screenshot', async () => {
    await homePage.takeHomePageScreenshot();
  });
});
