import { Page, Locator } from '@playwright/test';

export class ProductDetailsPage {
  readonly page: Page;
  readonly menuButton: Locator;
  readonly menuIcon: Locator;
  readonly pageTitle: Locator;
  readonly backButton: Locator;
  readonly backButtonIcon: Locator;
  readonly productImage: Locator;
  readonly productName: Locator;
  readonly productDescription: Locator;
  readonly productPrice: Locator;
  readonly addToCartButton: Locator;
  readonly footer: Locator;
  readonly socialLinks: Locator;

  constructor(page: Page) {
    this.page = page;
    this.menuButton = page.locator('#react-burger-menu-btn');
    this.menuIcon = page.locator('img[alt="Open Menu"]');
    // The Product Details page does not have a .title element; use productName as the title
    this.pageTitle = page.locator('[data-test="inventory-item-name"]');
    this.backButton = page.locator('[data-test="back-to-products"]');
    this.backButtonIcon = this.backButton.locator('img');
    this.productImage = page.locator('.inventory_details_img');
    // this.productName = page.locator('.inventory_details_name');
    this.productName = page.locator('[data-test="inventory-item-name"]');
    this.productDescription = page.locator('.inventory_details_desc');
    this.productPrice = page.locator('.inventory_details_price');
    this.addToCartButton = page.locator('button').filter({ hasText: 'Add to cart' });
    this.footer = page.locator('footer');
    this.socialLinks = page.locator('footer a');
  }
}
