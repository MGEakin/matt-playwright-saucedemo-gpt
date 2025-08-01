import { Page, Locator } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;
  readonly loginLogo: Locator;
  readonly botLogo: Locator;
  readonly infoPanel: Locator;
  readonly acceptedUsernamesHeading: Locator;
  readonly acceptedUsernamesList: Locator;
  readonly passwordHeading: Locator;
  readonly passwordText: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameInput = page.locator('[data-test="username"]');
    this.passwordInput = page.locator('[data-test="password"]');
    this.loginButton = page.locator('[data-test="login-button"]');
    this.errorMessage = page.locator('[data-test="error"]');
    this.loginLogo = page.locator('.login_logo');
    this.botLogo = page.locator('.bot_column');
    this.infoPanel = page.locator('.login_credentials_wrap');
    this.acceptedUsernamesHeading = page.locator('h4').filter({ hasText: 'Accepted usernames are:' });
    this.acceptedUsernamesList = page.locator('.login_credentials_wrap').locator('li, div:has-text("standard_user")');
    this.passwordHeading = page.locator('h4').filter({ hasText: 'Password for all users:' });
    this.passwordText = page.locator('.login_password');
  }

  async goto() {
    await this.page.goto('/');
  }

  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}
