import type { Locator, Page } from '@playwright/test';
import { inventoryPageSelectors } from '../selectors/InventoryPage.selectors';

export class InventoryPage {
  readonly products: Locator;
  readonly productNames: Locator;
  readonly sortContainer: Locator;

  constructor(private readonly page: Page) {
    this.products = page.locator(inventoryPageSelectors.product);
    this.productNames = page.locator(inventoryPageSelectors.productName);
    this.sortContainer = page.locator(inventoryPageSelectors.sortContainer);
  }

  async sortBy(value: 'az' | 'za' | 'lohi' | 'hilo'): Promise<void> {
    await this.sortContainer.selectOption(value);
  }

  async addProductToCart(productName: string): Promise<void> {
    const product = this.products.filter({ hasText: productName });
    await product.locator(inventoryPageSelectors.addToCartButton).click();
  }
}