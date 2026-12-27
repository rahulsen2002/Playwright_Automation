export const inventoryPageSelectors = {
  product: '[data-test="inventory-item"]',
  addToCartButton: 'button[data-test^="add-to-cart-"]',
  productName: '[data-test="inventory-item-name"]',
  sortContainer: '[data-test="product-sort-container"]',
} as const;