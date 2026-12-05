// Page object: login screen. Selectors live here so tests never repeat them.
class LoginPage {
  visit() {
    cy.visit('/');
  }

  // Types credentials and submits. Empty strings are skipped (cy.type rejects them).
  login(username: string, password: string) {
    if (username) cy.get('[data-test="username"]').type(username);
    if (password) cy.get('[data-test="password"]').type(password, { log: false });
    cy.get('[data-test="login-button"]').click();
  }

  errorMessage() {
    return cy.get('[data-test="error"]');
  }
}

export const loginPage = new LoginPage();
