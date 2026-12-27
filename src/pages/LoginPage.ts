import type { Locator, Page } from '@playwright/test';
import { loginPageSelectors } from '../selectors/LoginPage.selectors';

export class LoginPage {
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;

  constructor(private readonly page: Page) {
    this.usernameInput = page.locator(loginPageSelectors.usernameInput);
    this.passwordInput = page.locator(loginPageSelectors.passwordInput);
    this.loginButton = page.locator(loginPageSelectors.loginButton);
    this.errorMessage = page.locator(loginPageSelectors.errorMessage);
  }

  async open(baseUrl: string): Promise<void> {
    await this.page.goto(baseUrl);
  }

  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
   
  }
}