import { inventoryPage } from '../pages/InventoryPage';

describe('Inventory', () => {
  beforeEach(() => cy.login());

  it('shows the six products', { tags: ['@smoke', '@regression'] }, () => {
    inventoryPage.items().should('have.length', 6);
  });

  it('sorts by name A to Z', { tags: '@regression' }, () => {
    inventoryPage.sortBy('az');
    inventoryPage.productNames().then((names) => {
      expect(names).to.deep.equal([...names].sort());
    });
  });

  it('sorts by name Z to A', { tags: '@regression' }, () => {
    inventoryPage.sortBy('za');
    inventoryPage.productNames().then((names) => {
      expect(names).to.deep.equal([...names].sort().reverse());
    });
  });

  it('sorts by price low to high', { tags: ['@smoke', '@regression'] }, () => {
    inventoryPage.sortBy('lohi');
    inventoryPage.productPrices().then((prices) => {
      expect(prices).to.deep.equal([...prices].sort((a, b) => a - b));
    });
  });

  it('sorts by price high to low', { tags: '@regression' }, () => {
    inventoryPage.sortBy('hilo');
    inventoryPage.productPrices().then((prices) => {
      expect(prices).to.deep.equal([...prices].sort((a, b) => b - a));
    });
  });
});
