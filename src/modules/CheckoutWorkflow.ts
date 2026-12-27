import type { CheckoutDetails } from '../types';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { InventoryPage } from '../pages/InventoryPage';
import { LoginPage } from '../pages/LoginPage';

export class CheckoutWorkflow {
  constructor(
    private readonly baseUrl: string,
    private readonly loginPage: LoginPage,
    private readonly inventoryPage: InventoryPage,
    private readonly cartPage: CartPage,
    private readonly checkoutPage: CheckoutPage,
  ) {}

  async login(username: string, password: string): Promise<void> {
    await this.loginPage.open(this.baseUrl);
    await this.loginPage.login(username, password);
  }

  async addProduct(productName: string): Promise<void> {
    await this.inventoryPage.addProductToCart(productName);
    await this.cartPage.open();
  }

  async enterCheckoutDetails(details: CheckoutDetails): Promise<void> {
    await this.cartPage.startCheckout();
    await this.checkoutPage.enterCustomerDetails(details);
  }

  async submitOrder(): Promise<void> {
    await this.checkoutPage.finishOrder();
  }

  async openCartAfterOrder(): Promise<void> {
    await this.checkoutPage.returnToInventory();
    await this.cartPage.open();
  }
}