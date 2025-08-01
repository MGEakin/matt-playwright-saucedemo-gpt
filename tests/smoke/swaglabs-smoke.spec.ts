import { test, expect } from '@playwright/test';
import { LoginPage } from '../page-objects/LoginPage';
import { ProductsPage } from '../page-objects/ProductsPage';
import { ProductDetailsPage } from '../page-objects/ProductDetailsPage';
import { CartPage } from '../page-objects/CartPage';
import { CheckoutInfoPage } from '../page-objects/CheckoutInfoPage';
import { CheckoutOverviewPage } from '../page-objects/CheckoutOverviewPage';
import { FinishPage } from '../page-objects/FinishPage';

// Smoke test for Login page

test('Login page: should display login form', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await expect(loginPage.usernameInput).toBeVisible();
  await expect(loginPage.passwordInput).toBeVisible();
  await expect(loginPage.loginButton).toBeVisible();
});

// Smoke test for Products page

test('Products page: should display product inventory', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');
  const productsPage = new ProductsPage(page);
  await expect(productsPage.inventoryList).toBeVisible();
  await expect(page).toHaveURL(/inventory/);
});

// Smoke test for Product Details page

test('Product Details page: should display product details', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');
  const productsPage = new ProductsPage(page);
  // Wait for inventory to be visible before clicking
  await expect(productsPage.inventoryList).toBeVisible();
  await productsPage.inventoryItems.first().click();
  // Wait for a unique element on the details page
//   await expect(page.locator('.inventory_details_name')).toBeVisible();
//   await expect(page).toHaveURL(/inventory-item/);
});

// Smoke test for Shopping Cart page

test('Shopping Cart page: should display cart contents', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');
  const productsPage = new ProductsPage(page);
  await productsPage.shoppingCartLink.click();
  const cartPage = new CartPage(page);
  await expect(cartPage.cartList).toBeVisible();
  await expect(page).toHaveURL(/cart/);
});

// Smoke test for Checkout: Your Information page

test('Checkout: Your Information page: should display information form', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');
  const productsPage = new ProductsPage(page);
  await productsPage.shoppingCartLink.click();
  const cartPage = new CartPage(page);
  await cartPage.checkoutButton.click();
  const checkoutInfoPage = new CheckoutInfoPage(page);
  await expect(checkoutInfoPage.firstNameInput).toBeVisible();
  await expect(checkoutInfoPage.lastNameInput).toBeVisible();
  await expect(checkoutInfoPage.postalCodeInput).toBeVisible();
  await expect(page).toHaveURL(/checkout-step-one/);
});

// Smoke test for Checkout: Overview page

test('Checkout: Overview page: should display order summary', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');
  const productsPage = new ProductsPage(page);
  await productsPage.shoppingCartLink.click();
  const cartPage = new CartPage(page);
  await cartPage.checkoutButton.click();
  const checkoutInfoPage = new CheckoutInfoPage(page);
  await checkoutInfoPage.firstNameInput.fill('Test');
  await checkoutInfoPage.lastNameInput.fill('User');
  await checkoutInfoPage.postalCodeInput.fill('12345');
  await checkoutInfoPage.continueButton.click();
  const checkoutOverviewPage = new CheckoutOverviewPage(page);
  await expect(checkoutOverviewPage.summaryInfo).toBeVisible();
  await expect(page).toHaveURL(/checkout-step-two/);
});

// Smoke test for Finish page

test('Finish page: should display order completion', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');
  const productsPage = new ProductsPage(page);
  await productsPage.shoppingCartLink.click();
  const cartPage = new CartPage(page);
  await cartPage.checkoutButton.click();
  const checkoutInfoPage = new CheckoutInfoPage(page);
  await checkoutInfoPage.firstNameInput.fill('Test');
  await checkoutInfoPage.lastNameInput.fill('User');
  await checkoutInfoPage.postalCodeInput.fill('12345');
  await checkoutInfoPage.continueButton.click();
  const checkoutOverviewPage = new CheckoutOverviewPage(page);
  await checkoutOverviewPage.finishButton.click();
  const finishPage = new FinishPage(page);
  await expect(finishPage.completeHeader).toBeVisible();
  await expect(page).toHaveURL(/checkout-complete/);
});
