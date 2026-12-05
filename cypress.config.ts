import { defineConfig } from 'cypress';
import { plugin as grepPlugin } from '@cypress/grep/plugin';

export default defineConfig({
  allowCypressEnv: false, // test code does not read Cypress.env(), so keep it off
  e2e: {
    // Public practice site – every cy.visit('/') is relative to this
    baseUrl: 'https://www.saucedemo.com',
    specPattern: 'cypress/e2e/**/*.cy.ts',
    supportFile: 'cypress/support/e2e.ts',
    viewportWidth: 1280,
    viewportHeight: 800,
    video: false, // keeps CI fast and artefacts small
    screenshotOnRunFailure: true,
    // Retry only in headless/CI runs, so flakiness is absorbed there but visible when debugging
    retries: { runMode: 2, openMode: 0 },
    // One JSON file per spec; they are merged into a single HTML report afterwards
    reporter: 'mochawesome',
    reporterOptions: {
      reportDir: 'cypress/reports/json',
      overwrite: false,
      html: false,
      json: true,
    },
    setupNodeEvents(on, config) {
      grepPlugin(config); // enables filtering by tag, e.g. --expose grepTags=@smoke
      return config;
    },
  },
});
