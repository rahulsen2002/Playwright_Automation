import type { Locator, Page } from '@playwright/test';
import { cartPageSelectors } from '../selectors/CartPage.selectors';

export class CartPage {
  readonly cartItems: Locator;
  readonly checkoutButton: Locator;
  readonly cartLink: Locator;
  readonly removeButton: Locator;

  constructor(private readonly page: Page) {
    this.cartItems = page.locator(cartPageSelectors.cartItems);
    this.removeButton = page.locator(cartPageSelectors.removeButton);
    this.checkoutButton = page.getByRole(cartPageSelectors.checkoutButton.role, {
      name: cartPageSelectors.checkoutButton.name,
    });
    this.cartLink = page.locator(cartPageSelectors.cartLink);
  }

  async open(): Promise<void> {
    await this.cartLink.click();
  }

  async removeFirstItem(): Promise<void> {
    await this.removeButton.first().click();
  }

  async startCheckout(): Promise<void> {
    await this.checkoutButton.click();
  }
}