import type { Locator, Page } from '@playwright/test';
import type { CheckoutDetails } from '../types';
import { checkoutPageSelectors } from '../selectors/CheckoutPage.selectors';

export class CheckoutPage {
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly postalCodeInput: Locator;
  readonly continueButton: Locator;
  readonly orderSummaryItems: Locator;
  readonly finishButton: Locator;
  readonly orderConfirmation: Locator;
  readonly backHomeButton: Locator;
  readonly errorMessage: Locator;

  constructor(private readonly page: Page) {
    this.firstNameInput = page.locator(checkoutPageSelectors.firstNameInput);
    this.lastNameInput = page.locator(checkoutPageSelectors.lastNameInput);
    this.postalCodeInput = page.locator(checkoutPageSelectors.postalCodeInput);
    this.errorMessage = page.locator(checkoutPageSelectors.errorMessage);
    this.continueButton = page.getByRole(
      checkoutPageSelectors.continueButton.role,
      { name: checkoutPageSelectors.continueButton.name },
    );
    this.orderSummaryItems = page.locator(checkoutPageSelectors.orderSummaryItems);
    this.finishButton = page.getByRole(checkoutPageSelectors.finishButton.role, {
      name: checkoutPageSelectors.finishButton.name,
    });
    this.orderConfirmation = page.getByText(
      checkoutPageSelectors.orderConfirmationText,
      { exact: true },
    );
    this.backHomeButton = page.getByRole(
      checkoutPageSelectors.backHomeButton.role,
      { name: checkoutPageSelectors.backHomeButton.name },
    );
  }

  async enterCustomerDetails(details: CheckoutDetails): Promise<void> {
    await this.firstNameInput.fill(details.firstName);
    await this.lastNameInput.fill(details.lastName);
    await this.postalCodeInput.fill(details.postalCode);
    await this.continueButton.click();
  }

  async continueWithoutCustomerDetails(): Promise<void> {
    await this.continueButton.click();
  }

  async finishOrder(): Promise<void> {
    await this.finishButton.click();
  }

  async returnToInventory(): Promise<void> {
    await this.backHomeButton.click();
  }
}