import { Given, Then, When } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { sauceDemoConfig } from '../../testdata/sauceDemo';
import type { CustomWorld } from '../fixture/world';

Given('I open the Sauce Demo login page', async function (
  this: CustomWorld,
): Promise<void> {
  await this.loginPage.open(sauceDemoConfig.baseUrl);
});

When('I try to log in with username {string} and password {string}', async function (
  this: CustomWorld,
  username: string,
  password: string,
): Promise<void> {
  await this.loginPage.login(username, password);
});

Then('I see the login error {string}', async function (
  this: CustomWorld,
  expectedMessage: string,
): Promise<void> {
  await expect(this.loginPage.errorMessage).toHaveText(expectedMessage);
});

When('I sort inventory by {string}', async function (
  this: CustomWorld,
  value: 'az' | 'za' | 'lohi' | 'hilo',
): Promise<void> {
  await this.inventoryPage.sortBy(value);
});

Then('the inventory names are in descending alphabetical order', async function (
  this: CustomWorld,
): Promise<void> {
  const names = await this.inventoryPage.productNames.allTextContents();
  const sortedNames = [...names].sort((left, right) => right.localeCompare(left));
  expect(names).toEqual(sortedNames);
});

When('I open the cart', async function (this: CustomWorld): Promise<void> {
  await this.cartPage.open();
});

When('I remove the first cart item', async function (
  this: CustomWorld,
): Promise<void> {
  await this.cartPage.removeFirstItem();
});

When('I open checkout without customer details', async function (
  this: CustomWorld,
): Promise<void> {
  await this.cartPage.startCheckout();
  await this.checkoutPage.continueWithoutCustomerDetails();
});

Then('I see the checkout error {string}', async function (
  this: CustomWorld,
  expectedMessage: string,
): Promise<void> {
  await expect(this.checkoutPage.errorMessage).toHaveText(expectedMessage);
});
