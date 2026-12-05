import products from '../fixtures/products.json';
import checkout from '../fixtures/checkout.json';
import { inventoryPage } from '../pages/InventoryPage';
import { cartPage } from '../pages/CartPage';
import { checkoutPage } from '../pages/CheckoutPage';

const { firstName, lastName, postalCode } = checkout.customer;

describe('Checkout', () => {
  // Every test starts with one item in the cart, on the "your information" step
  beforeEach(() => {
    cy.login();
    inventoryPage.addToCart(products.backpack.id);
    inventoryPage.openCart();
    cartPage.checkout();
  });

  it('completes a full purchase', { tags: ['@smoke', '@regression'] }, () => {
    checkoutPage.fillDetails(firstName, lastName, postalCode);
    checkoutPage.continue();
    cy.url().should('include', '/checkout-step-two.html');
    checkoutPage.finish();
    cy.url().should('include', '/checkout-complete.html');
    checkoutPage.completeHeader().should('have.text', 'Thank you for your order!');
  });

  it('shows the correct item total on the overview', { tags: '@regression' }, () => {
    checkoutPage.fillDetails(firstName, lastName, postalCode);
    checkoutPage.continue();
    checkoutPage.subtotalLabel().should('contain', `$${products.backpack.price}`);
  });

  it('requires a first name', { tags: '@regression' }, () => {
    checkoutPage.fillDetails('', lastName, postalCode);
    checkoutPage.continue();
    checkoutPage.errorMessage().should('contain', 'First Name is required');
  });

  it('requires a last name', { tags: '@regression' }, () => {
    checkoutPage.fillDetails(firstName, '', postalCode);
    checkoutPage.continue();
    checkoutPage.errorMessage().should('contain', 'Last Name is required');
  });

  it('requires a postal code', { tags: '@regression' }, () => {
    checkoutPage.fillDetails(firstName, lastName, '');
    checkoutPage.continue();
    checkoutPage.errorMessage().should('contain', 'Postal Code is required');
  });
});
