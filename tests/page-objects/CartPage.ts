import { Page, Locator } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly menuButton: Locator;
  readonly menuIcon: Locator;
  readonly cartTitle: Locator;
  readonly cartBadge: Locator;
  readonly cartList: Locator;
  readonly cartItems: Locator;
  readonly itemQty: Locator;
  readonly itemName: Locator;
  readonly itemDescription: Locator;
  readonly itemPrice: Locator;
  readonly removeButton: Locator;
  readonly continueShoppingButton: Locator;
  readonly continueShoppingIcon: Locator;
  readonly checkoutButton: Locator;
  readonly footer: Locator;
  readonly socialLinks: Locator;

  constructor(page: Page) {
    this.page = page;
    this.menuButton = page.locator('#react-burger-menu-btn');
    this.menuIcon = page.locator('img[alt="Open Menu"]');
    this.cartTitle = page.locator('.title');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.cartList = page.locator('.cart_list');
    this.cartItems = page.locator('.cart_item');
    this.itemQty = page.locator('.cart_quantity');
    this.itemName = page.locator('.inventory_item_name');
    this.itemDescription = page.locator('.inventory_item_desc');
    this.itemPrice = page.locator('.inventory_item_price');
    this.removeButton = page.locator('button').filter({ hasText: 'Remove' });
    this.continueShoppingButton = page.locator('[data-test="continue-shopping"]');
    this.continueShoppingIcon = this.continueShoppingButton.locator('img');
    this.checkoutButton = page.locator('[data-test="checkout"]');
    this.footer = page.locator('footer');
    this.socialLinks = page.locator('footer a');
  }
  get pageTitle() {
    return this.page.locator('.title');
  }
}
