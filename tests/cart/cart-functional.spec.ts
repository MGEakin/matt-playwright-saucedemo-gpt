import { test, expect } from '@playwright/test';
import { LoginPage } from '../page-objects/LoginPage';
import { ProductsPage } from '../page-objects/ProductsPage';
import { ProductDetailsPage } from '../page-objects/ProductDetailsPage';
import { CartPage } from '../page-objects/CartPage';

test.describe('Cart Page Functional Tests', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    const productsPage = new ProductsPage(page);
    await expect(productsPage.inventoryList).toBeVisible();
    await productsPage.productNames.filter({ hasText: 'Sauce Labs Backpack' }).first().click();
    const detailsPage = new ProductDetailsPage(page);
    await detailsPage.addToCartButton.click();
    await page.locator('.shopping_cart_link').click();
    await expect(page).toHaveURL(/cart/);
  });

  test('should display all main elements on the cart page', async ({ page }) => {
    const cartPage = new CartPage(page);
    await expect(cartPage.menuButton).toBeVisible();
    await expect(cartPage.pageTitle).toBeVisible();
    await expect(cartPage.cartBadge).toBeVisible();
    await expect(cartPage.cartList).toBeVisible();
    await expect(cartPage.cartItems).toHaveCount(1);
    await expect(cartPage.itemQty.first()).toHaveText('1');
    await expect(cartPage.itemName.first()).toHaveText('Sauce Labs Backpack');
    await expect(cartPage.itemDescription.first()).toBeVisible();
    await expect(cartPage.itemPrice.first()).toBeVisible();
    await expect(cartPage.removeButton.first()).toBeVisible();
    await expect(cartPage.continueShoppingButton).toBeVisible();
    await expect(cartPage.checkoutButton).toBeVisible();
    await expect(cartPage.footer).toBeVisible();
    await expect(cartPage.socialLinks).toHaveCount(3);
  });

  test('should remove item from cart', async ({ page }) => {
    const cartPage = new CartPage(page);
    await cartPage.removeButton.first().click();
    await expect(cartPage.cartItems).toHaveCount(0);
    await expect(cartPage.cartBadge).not.toBeVisible();
  });

  test('should continue shopping', async ({ page }) => {
    const cartPage = new CartPage(page);
    await cartPage.continueShoppingButton.click();
    await expect(page).toHaveURL(/inventory/);
  });

  test('should proceed to checkout', async ({ page }) => {
    const cartPage = new CartPage(page);
    await cartPage.checkoutButton.click();
    await expect(page).toHaveURL(/checkout-step-one/);
  });
});
