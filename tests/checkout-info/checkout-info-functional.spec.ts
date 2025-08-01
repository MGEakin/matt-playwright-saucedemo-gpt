import { test, expect } from '@playwright/test';
import { LoginPage } from '../page-objects/LoginPage';
import { ProductsPage } from '../page-objects/ProductsPage';
import { CartPage } from '../page-objects/CartPage';
import { CheckoutInfoPage } from '../page-objects/CheckoutInfoPage';

test.describe('Checkout: Your Information Functional Tests', () => {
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
  });

  test('should display all main elements on the checkout info page', async ({ page }) => {
    const checkoutInfoPage = new CheckoutInfoPage(page);
    await expect(checkoutInfoPage.title).toHaveText('Checkout: Your Information');
    await expect(checkoutInfoPage.firstNameInput).toBeVisible();
    await expect(checkoutInfoPage.lastNameInput).toBeVisible();
    await expect(checkoutInfoPage.postalCodeInput).toBeVisible();
    await expect(checkoutInfoPage.continueButton).toBeVisible();
    await expect(checkoutInfoPage.cancelButton).toBeVisible();
  });

  test('should show error if required fields are missing', async ({ page }) => {
    const checkoutInfoPage = new CheckoutInfoPage(page);
    await checkoutInfoPage.continueButton.click();
    await expect(checkoutInfoPage.errorMessage).toBeVisible();
    await expect(checkoutInfoPage.errorMessage).toContainText('Error');
  });

  test('should proceed to overview page with valid info', async ({ page }) => {
    const checkoutInfoPage = new CheckoutInfoPage(page);
    await checkoutInfoPage.firstNameInput.fill('John');
    await checkoutInfoPage.lastNameInput.fill('Doe');
    await checkoutInfoPage.postalCodeInput.fill('12345');
    await checkoutInfoPage.continueButton.click();
    await expect(page).toHaveURL(/checkout-step-two/);
  });
});
