// Page object: the three checkout screens (your info -> overview -> complete).
class CheckoutPage {
  // Step one: customer details. Empty strings are skipped (cy.type rejects them).
  fillDetails(firstName: string, lastName: string, postalCode: string) {
    if (firstName) cy.get('[data-test="firstName"]').type(firstName);
    if (lastName) cy.get('[data-test="lastName"]').type(lastName);
    if (postalCode) cy.get('[data-test="postalCode"]').type(postalCode);
  }

  continue() {
    cy.get('[data-test="continue"]').click();
  }

  errorMessage() {
    return cy.get('[data-test="error"]');
  }

  // Step two: overview
  subtotalLabel() {
    return cy.get('[data-test="subtotal-label"]');
  }

  totalLabel() {
    return cy.get('[data-test="total-label"]');
  }

  finish() {
    cy.get('[data-test="finish"]').click();
  }

  // Step three: confirmation
  completeHeader() {
    return cy.get('[data-test="complete-header"]');
  }
}

export const checkoutPage = new CheckoutPage();
