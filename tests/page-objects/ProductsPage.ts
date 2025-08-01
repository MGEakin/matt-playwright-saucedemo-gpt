import { Page, Locator } from '@playwright/test';

export class ProductsPage {
  readonly page: Page;
  readonly menuButton: Locator;
  readonly menuIcon: Locator;
  readonly pageTitle: Locator;
  readonly sortDropdown: Locator;
  readonly sortOptions: Locator;
  readonly inventoryList: Locator;
  readonly inventoryItems: Locator;
  readonly productNames: Locator;
  readonly productImages: Locator;
  readonly productDescriptions: Locator;
  readonly productPrices: Locator;
  readonly addToCartButtons: Locator;
  readonly shoppingCartLink: Locator;
  readonly footer: Locator;
  readonly socialLinks: Locator;

  constructor(page: Page) {
    this.page = page;
    this.menuButton = page.locator('#react-burger-menu-btn');
    this.menuIcon = page.locator('img[alt="Open Menu"]');
    this.pageTitle = page.locator('.title');
    this.sortDropdown = page.locator('[data-test="product_sort_container"]');
    this.sortOptions = this.sortDropdown.locator('option');
    this.inventoryList = page.locator('.inventory_list');
    this.inventoryItems = page.locator('.inventory_item');
    this.productNames = page.locator('.inventory_item_name');
    this.productImages = page.locator('.inventory_item_img img');
    this.productDescriptions = page.locator('.inventory_item_desc');
    this.productPrices = page.locator('.inventory_item_price');
    this.addToCartButtons = page.locator('button').filter({ hasText: 'Add to cart' });
    this.shoppingCartLink = page.locator('.shopping_cart_link');
    this.footer = page.locator('footer');
    this.socialLinks = page.locator('footer a');
  }
}
