import users from '../fixtures/users.json';

// cy.login('standard_user') – logs in once via the UI, then restores the session
// (cookies) on later calls so each test does not repeat the login screen.
Cypress.Commands.add('login', (username: string = users.standard) => {
  cy.session(username, () => {
    cy.visit('/');
    cy.get('[data-test="username"]').type(username);
    cy.get('[data-test="password"]').type(users.password, { log: false });
    cy.get('[data-test="login-button"]').click();
    cy.url().should('include', '/inventory.html');
  });
  // The site answers a direct load of /inventory.html with HTTP 404 but still renders the
  // app (it is a single-page app), so we ignore the status code here.
  cy.visit('/inventory.html', { failOnStatusCode: false });
});

// cy.getByTest('login-button') – shorthand for the site's data-test attributes
Cypress.Commands.add('getByTest', (id: string) => cy.get(`[data-test="${id}"]`));
