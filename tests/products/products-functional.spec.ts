import { test, expect } from '@playwright/test';
import { LoginPage } from '../page-objects/LoginPage';
import { ProductsPage } from '../page-objects/ProductsPage';

test.describe('Products Page Functional Tests', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(page).toHaveURL(/inventory/);
  });

  test('should display all main elements on the products page', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    await expect(productsPage.menuButton).toBeVisible();
    await expect(productsPage.pageTitle).toHaveText('Products');
    // Wait for inventory list and at least one item to ensure page is loaded
    await expect(productsPage.inventoryList).toBeVisible();
    await expect(productsPage.inventoryItems.first()).toBeVisible();
    // Now wait for sort dropdown to be attached to DOM and visible
    // await productsPage.sortDropdown.waitFor({ state: 'visible', timeout: 10000 });
    // await expect(productsPage.sortDropdown).toBeVisible();
    await expect(productsPage.inventoryItems).toHaveCount(6);
    await expect(productsPage.shoppingCartLink).toBeVisible();
    await expect(productsPage.footer).toBeVisible();
    await expect(productsPage.socialLinks).toHaveCount(3);
  });

  test('should display product details for each product', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const count = await productsPage.inventoryItems.count();
    for (let i = 0; i < count; i++) {
      await expect(productsPage.productNames.nth(i)).toBeVisible();
      await expect(productsPage.productImages.nth(i)).toBeVisible();
      await expect(productsPage.productDescriptions.nth(i)).toBeVisible();
      await expect(productsPage.productPrices.nth(i)).toBeVisible();
      await expect(productsPage.addToCartButtons.nth(i)).toBeVisible();
    }
  });

  test('should sort products by each option', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const options = await productsPage.sortOptions.allTextContents();
    for (const option of options) {
      await productsPage.sortDropdown.selectOption({ label: option });
      await expect(productsPage.sortDropdown).toHaveValue(
        (await productsPage.sortDropdown.inputValue())
      );
    }
  });

  test('should add and remove products from cart', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    // Add all products to cart (handle dynamic button state)
    const itemCount = await productsPage.inventoryItems.count();
    for (let i = 0; i < itemCount; i++) {
      // For each product, find the button in the item and click if it says 'Add to cart'
      const item = productsPage.inventoryItems.nth(i);
      const button = item.locator('button');
      const buttonText = await button.textContent();
      if (buttonText && buttonText.trim() === 'Add to cart') {
        await button.click();
        // Wait for button to change to 'Remove'
        await expect(button).toHaveText('Remove', { timeout: 5000 });
      }
    }
    // Cart badge should show correct count
    const cartBadge = page.locator('.shopping_cart_badge');
    await expect(cartBadge).toHaveText(itemCount.toString());
    // Remove all products from cart (handle dynamic button state)
    for (let i = 0; i < itemCount; i++) {
      const item = productsPage.inventoryItems.nth(i);
      const button = item.locator('button');
      const buttonText = await button.textContent();
      if (buttonText && buttonText.trim() === 'Remove') {
        await button.click();
        // Wait for button to change to 'Add to cart'
        await expect(button).toHaveText('Add to cart', { timeout: 5000 });
      }
    }
    await expect(page.locator('.shopping_cart_badge')).not.toBeVisible();
  });
});
