// Page object: shopping cart.
class CartPage {
  items() {
    return cy.get('[data-test="inventory-item"]');
  }

  itemNames() {
    return cy.get('[data-test="inventory-item-name"]');
  }

  remove(productId: string) {
    cy.get(`[data-test="remove-${productId}"]`).click();
  }

  checkout() {
    cy.get('[data-test="checkout"]').click();
  }
}

export const cartPage = new CartPage();
