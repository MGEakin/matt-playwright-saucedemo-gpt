import { test, expect } from '@playwright/test';
import { LoginPage } from '../page-objects/LoginPage';
import { ProductsPage } from '../page-objects/ProductsPage';
import { ProductDetailsPage } from '../page-objects/ProductDetailsPage';

test.describe('Product Details Page Functional Tests', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    const productsPage = new ProductsPage(page);
    await expect(productsPage.inventoryList).toBeVisible();
    await productsPage.productNames.filter({ hasText: 'Sauce Labs Backpack' }).first().click();
    await expect(page).toHaveURL(/inventory-item/);
  });

  test('should display all main elements on the product details page', async ({ page }) => {
    const detailsPage = new ProductDetailsPage(page);
    await expect(detailsPage.menuButton).toBeVisible();
    await expect(detailsPage.pageTitle).toBeVisible();
    await expect(detailsPage.backButton).toBeVisible();
    await expect(detailsPage.productImage).toBeVisible();
    await expect(detailsPage.productName).toHaveText('Sauce Labs Backpack');
    await expect(detailsPage.productDescription).toBeVisible();
    await expect(detailsPage.productPrice).toBeVisible();
    await expect(detailsPage.addToCartButton).toBeVisible();
    await expect(detailsPage.footer).toBeVisible();
    await expect(detailsPage.socialLinks).toHaveCount(3);
  });

  test('should add product to cart and verify cart badge', async ({ page }) => {
    const detailsPage = new ProductDetailsPage(page);
    await detailsPage.addToCartButton.click();
    const cartBadge = page.locator('.shopping_cart_badge');
    await expect(cartBadge).toHaveText('1');
  });

  test('should go back to products page', async ({ page }) => {
    const detailsPage = new ProductDetailsPage(page);
    await detailsPage.backButton.click();
    await expect(page).toHaveURL(/inventory/);
  });
});
