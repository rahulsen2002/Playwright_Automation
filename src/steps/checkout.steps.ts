import { Given, Then, When } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { sauceDemoConfig } from '../../testdata/sauceDemo';
import { CustomWorld } from '../fixture/world';

Given('I am logged in as an accepted demo user', async function (
  this: CustomWorld,
): Promise<void> {
  await this.workflow.login(sauceDemoConfig.username, sauceDemoConfig.password);
});

When('I add {string} to my cart', async function (
  this: CustomWorld,
  productName: string,
): Promise<void> {
  await this.workflow.addProduct(productName);
});

When('I continue checkout with valid customer details', async function (
  this: CustomWorld,
): Promise<void> {
  await this.workflow.enterCheckoutDetails(sauceDemoConfig.checkoutDetails);
});

Then('the order summary contains {string}', async function (
  this: CustomWorld,
  productName: string,
): Promise<void> {
  await expect(this.checkoutPage.orderSummaryItems).toContainText(productName);
});

When('I submit the order', async function (this: CustomWorld): Promise<void> {
  await this.workflow.submitOrder();
});

Then('I see the order confirmation', async function (
  this: CustomWorld,
): Promise<void> {
  await expect(this.checkoutPage.orderConfirmation).toBeVisible();
  await expect(this.page).toHaveURL(/checkout-complete\.html/);
});

Then('the cart is empty', async function (this: CustomWorld): Promise<void> {
  if (!/cart\.html/.test(this.page.url())) {
    await this.workflow.openCartAfterOrder();
  }
  await expect(this.cartPage.cartItems).toHaveCount(0);
});