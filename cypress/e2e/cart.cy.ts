import products from '../fixtures/products.json';
import { inventoryPage } from '../pages/InventoryPage';
import { cartPage } from '../pages/CartPage';

describe('Cart', () => {
  beforeEach(() => cy.login());

  it('adds a product and updates the cart badge', { tags: ['@smoke', '@regression'] }, () => {
    inventoryPage.addToCart(products.backpack.id);
    inventoryPage.cartBadge().should('have.text', '1');
    inventoryPage.openCart();
    cartPage.itemNames().should('contain.text', products.backpack.name);
  });

  it('adds several products', { tags: '@regression' }, () => {
    inventoryPage.addToCart(products.backpack.id);
    inventoryPage.addToCart(products.bikeLight.id);
    inventoryPage.cartBadge().should('have.text', '2');
    inventoryPage.openCart();
    cartPage.items().should('have.length', 2);
  });

  it('removes a product from the inventory page', { tags: '@regression' }, () => {
    inventoryPage.addToCart(products.backpack.id);
    inventoryPage.removeFromCart(products.backpack.id);
    inventoryPage.cartBadge().should('not.exist');
  });

  it('removes a product from inside the cart', { tags: ['@smoke', '@regression'] }, () => {
    inventoryPage.addToCart(products.backpack.id);
    inventoryPage.openCart();
    cartPage.remove(products.backpack.id);
    cartPage.items().should('have.length', 0);
  });
});
