// Type declarations so TypeScript knows about our custom commands.
declare namespace Cypress {
  interface Chainable {
    /** Log in as the given demo user (defaults to standard_user) and land on the inventory page. */
    login(username?: string): Chainable<void>;
    /** Select an element by its data-test attribute. */
    getByTest(id: string): Chainable<JQuery<HTMLElement>>;
  }
}
