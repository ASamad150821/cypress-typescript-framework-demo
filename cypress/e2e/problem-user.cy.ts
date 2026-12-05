import users from '../fixtures/users.json';
import products from '../fixtures/products.json';
import { inventoryPage } from '../pages/InventoryPage';
import { cartPage } from '../pages/CartPage';
import { checkoutPage } from '../pages/CheckoutPage';

// EXPECTED FINDINGS: saucedemo's problem_user is deliberately buggy so testers can practise
// spotting defects. These tests assert the defect IS present, so they pass today and will
// FAIL if the site is ever fixed – which is the signal to review and update them.
describe('problem_user – known defects (expected findings)', () => {
  beforeEach(() => cy.login(users.problem));

  it('[known defect] every product shows the same image', { tags: ['@regression', '@known-defect'] }, () => {
    inventoryPage.items().should('have.length', 6);
    cy.get('[data-test="inventory-item"] img').then(($imgs) => {
      const sources = $imgs.toArray().map((img) => img.getAttribute('src'));
      // A healthy catalogue would have 6 distinct images; here there is only 1
      expect(new Set(sources).size, 'distinct image sources').to.equal(1);
    });
  });

  it('[known defect] last name cannot be entered at checkout', { tags: ['@regression', '@known-defect'] }, () => {
    inventoryPage.addToCart(products.backpack.id);
    inventoryPage.openCart();
    cartPage.checkout();
    checkoutPage.fillDetails('Alex', 'Tester', 'SW1A 1AA');
    // The typed last name is lost, so the field stays empty...
    cy.getByTest('lastName').should('have.value', '');
    // ...and the form is rejected
    checkoutPage.continue();
    checkoutPage.errorMessage().should('contain', 'Last Name is required');
  });
});
