// Page object: product list ("inventory") page.
class InventoryPage {
  visit() {
    // Direct loads return HTTP 404 on this single-page app even though it renders
    cy.visit('/inventory.html', { failOnStatusCode: false });
  }

  items() {
    return cy.get('[data-test="inventory-item"]');
  }

  // Sort values used by the site: az, za, lohi, hilo
  sortBy(value: 'az' | 'za' | 'lohi' | 'hilo') {
    cy.get('[data-test="product-sort-container"]').select(value);
  }

  // Returns the visible product names, in on-screen order
  productNames() {
    return cy.get('[data-test="inventory-item-name"]').then(($els) => $els.toArray().map((el) => el.innerText));
  }

  // Returns the visible prices as numbers, in on-screen order
  productPrices() {
    return cy
      .get('[data-test="inventory-item-price"]')
      .then(($els) => $els.toArray().map((el) => parseFloat(el.innerText.replace('$', ''))));
  }

  // productId is the slug used in the button's data-test, e.g. "sauce-labs-backpack"
  addToCart(productId: string) {
    cy.get(`[data-test="add-to-cart-${productId}"]`).click();
  }

  removeFromCart(productId: string) {
    cy.get(`[data-test="remove-${productId}"]`).click();
  }

  cartBadge() {
    return cy.get('[data-test="shopping-cart-badge"]');
  }

  openCart() {
    cy.get('[data-test="shopping-cart-link"]').click();
  }
}

export const inventoryPage = new InventoryPage();
