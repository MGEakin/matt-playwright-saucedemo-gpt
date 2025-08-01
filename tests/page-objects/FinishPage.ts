import { Page, Locator } from '@playwright/test';

export class FinishPage {
  readonly page: Page;
  readonly title: Locator;
  readonly completeHeader: Locator;
  readonly completeText: Locator;
  readonly ponyExpressImg: Locator;
  readonly backHomeButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.title = page.locator('.title');
    this.completeHeader = page.locator('.complete-header');
    this.completeText = page.locator('.complete-text');
    this.ponyExpressImg = page.locator('.pony_express');
    this.backHomeButton = page.locator('[data-test="back-to-products"]');
  }
}
