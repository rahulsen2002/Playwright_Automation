export const checkoutPageSelectors = {
  firstNameInput: '#first-name',
  lastNameInput: '#last-name',
  postalCodeInput: '#postal-code',
  errorMessage: '[data-test="error"]',
  continueButton: { role: 'button', name: 'Continue' },
  orderSummaryItems: '.cart_item',
  finishButton: { role: 'button', name: 'Finish' },
  orderConfirmationText: 'Thank you for your order!',
  backHomeButton: { role: 'button', name: 'Back Home' },
} as const;