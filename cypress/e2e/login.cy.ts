import users from '../fixtures/users.json';
import { loginPage } from '../pages/LoginPage';

describe('Login', () => {
  beforeEach(() => loginPage.visit());

  it('logs in with a valid user', { tags: ['@smoke', '@regression'] }, () => {
    loginPage.login(users.standard, users.password);
    cy.url().should('include', '/inventory.html');
    cy.get('[data-test="title"]').should('have.text', 'Products');
  });

  it('rejects a wrong username/password', { tags: ['@smoke', '@regression'] }, () => {
    loginPage.login(users.invalid.username, users.invalid.password);
    loginPage.errorMessage().should('contain', 'Username and password do not match');
    cy.url().should('not.include', '/inventory.html');
  });

  it('blocks the locked-out user', { tags: ['@smoke', '@regression'] }, () => {
    loginPage.login(users.lockedOut, users.password);
    loginPage.errorMessage().should('contain', 'this user has been locked out');
  });

  it('requires a username', { tags: '@regression' }, () => {
    loginPage.login('', users.password);
    loginPage.errorMessage().should('contain', 'Username is required');
  });

  it('requires a password', { tags: '@regression' }, () => {
    loginPage.login(users.standard, '');
    loginPage.errorMessage().should('contain', 'Password is required');
  });

  it('does not let anonymous visitors open the inventory page', { tags: '@regression' }, () => {
    cy.visit('/inventory.html', { failOnStatusCode: false });
    loginPage.errorMessage().should('contain', 'You can only access');
  });

  it('logs out via the menu', { tags: '@regression' }, () => {
    cy.login();
    cy.get('#react-burger-menu-btn').click();
    cy.getByTest('logout-sidebar-link').click();
    cy.url().should('eq', `${Cypress.config('baseUrl')}/`);
  });
});
