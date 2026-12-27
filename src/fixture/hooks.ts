import { After, Before, Status } from '@cucumber/cucumber';
import { chromium } from '@playwright/test';
import { sauceDemoConfig } from '../../testdata/sauceDemo';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { InventoryPage } from '../pages/InventoryPage';
import { LoginPage } from '../pages/LoginPage';
import { CheckoutWorkflow } from '../modules/CheckoutWorkflow';
import { CustomWorld } from './world';

Before(async function (this: CustomWorld): Promise<void> {
  this.browser = await chromium.launch({ headless: process.env.CI ? true : false });
  this.context = await this.browser.newContext();
  this.page = await this.context.newPage();
  this.loginPage = new LoginPage(this.page);
  this.inventoryPage = new InventoryPage(this.page);
  this.cartPage = new CartPage(this.page);
  this.checkoutPage = new CheckoutPage(this.page);
  this.workflow = new CheckoutWorkflow(
    sauceDemoConfig.baseUrl,
    this.loginPage,
    this.inventoryPage,
    this.cartPage,
    this.checkoutPage,
  );
});

After(async function (this: CustomWorld, scenario): Promise<void> {
  if (scenario.result?.status === Status.FAILED && this.page) {
    await this.attach(await this.page.screenshot({ fullPage: true }), 'image/png');
  }
  await this.context?.close();
  await this.browser?.close();
});