import { test, expect } from '@playwright/test';
import { LoginPage } from '../page-objects/LoginPage';
import { ProductsPage } from '../page-objects/ProductsPage';
import { CartPage } from '../page-objects/CartPage';
import { CheckoutInfoPage } from '../page-objects/CheckoutInfoPage';
import { CheckoutOverviewPage } from '../page-objects/CheckoutOverviewPage';

test.describe('Checkout: Overview Functional Tests', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(page).toHaveURL(/inventory/);
    const productsPage = new ProductsPage(page);
    // Add backpack to cart
    const backpackIndex = await productsPage.productNames.allTextContents().then(names => names.findIndex(n => n.includes('Backpack')));
    expect(backpackIndex).toBeGreaterThanOrEqual(0);
    const item = productsPage.inventoryItems.nth(backpackIndex);
    const button = item.locator('button');
    if ((await button.textContent())?.trim() === 'Add to cart') {
      await button.click();
      await expect(button).toHaveText('Remove', { timeout: 5000 });
    }
    // Go to cart
    await productsPage.shoppingCartLink.click();
    const cartPage = new CartPage(page);
    await expect(cartPage.cartTitle).toBeVisible();
    // Click checkout
    await cartPage.checkoutButton.click();
    const checkoutInfoPage = new CheckoutInfoPage(page);
    await expect(checkoutInfoPage.title).toHaveText('Checkout: Your Information');
    // Fill out info and continue
    await checkoutInfoPage.firstNameInput.fill('John');
    await checkoutInfoPage.lastNameInput.fill('Doe');
    await checkoutInfoPage.postalCodeInput.fill('12345');
    await checkoutInfoPage.continueButton.click();
    const checkoutOverviewPage = new CheckoutOverviewPage(page);
    await expect(checkoutOverviewPage.title).toHaveText('Checkout: Overview');
  });

  test('should display all main elements on the checkout overview page', async ({ page }) => {
    const checkoutOverviewPage = new CheckoutOverviewPage(page);
    await expect(checkoutOverviewPage.title).toHaveText('Checkout: Overview');
    await expect(checkoutOverviewPage.summaryInfo).toBeVisible();
    await expect(checkoutOverviewPage.summarySubtotal).toBeVisible();
    await expect(checkoutOverviewPage.summaryTax).toBeVisible();
    await expect(checkoutOverviewPage.summaryTotal).toBeVisible();
    await expect(checkoutOverviewPage.finishButton).toBeVisible();
    await expect(checkoutOverviewPage.cancelButton).toBeVisible();
    await expect(checkoutOverviewPage.cartList).toBeVisible();
    await expect(checkoutOverviewPage.cartItems).toHaveCount(1);
  });

  test('should finish checkout and land on confirmation page', async ({ page }) => {
    const checkoutOverviewPage = new CheckoutOverviewPage(page);
    await checkoutOverviewPage.finishButton.click();
    await expect(page).toHaveURL(/checkout-complete/);
    await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!');
  });
});
