export const cartPageSelectors = {
  cartLink: '[data-test="shopping-cart-link"]',
  cartItems: '[data-test="inventory-item"]',
  removeButton: 'button[data-test^="remove-"]',
  checkoutButton: { role: 'button', name: 'Checkout' },
} as const;