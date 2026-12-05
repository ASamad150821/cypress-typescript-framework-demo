# Cypress + TypeScript Test Automation Framework

[![CI](https://github.com/ASamad150821/cypress-typescript-framework-demo/actions/workflows/ci.yml/badge.svg)](https://github.com/ASamad150821/cypress-typescript-framework-demo/actions/workflows/ci.yml)

A small, readable end-to-end test framework that shows how I structure UI automation for a client: page objects, typed custom commands, tagged smoke/regression suites, and a shareable HTML report produced on every CI run.

> **Demo project.** The tests run against [saucedemo.com](https://www.saucedemo.com), a public practice shop built for test automation. It is not a client system, and the usernames and password used here are the ones published on that site.

## What's covered

| Area | Scenarios |
| --- | --- |
| Login | valid login, wrong credentials, locked-out user, missing username/password, anonymous access blocked, logout |
| Inventory | product list, sort by name (A–Z, Z–A) and price (low–high, high–low) |
| Cart | add one/many products, badge count, remove from list, remove from cart |
| Checkout | full purchase end to end, order total, required-field validation (first name, last name, postal code) |
| Known defects | `problem_user` is deliberately broken on the site. Two tests document the defects as **expected findings** (identical product images, last name field unusable). They assert the defect is present, so they fail if the site is ever fixed, as a prompt to review. |

Tests are tagged `@smoke` (fast critical-path checks) and/or `@regression` (everything).

## Stack

- [Cypress](https://www.cypress.io/) 15 with TypeScript
- [@cypress/grep](https://github.com/cypress-io/cypress/tree/develop/npm/grep) for tag filtering
- [Mochawesome](https://github.com/adamgruber/mochawesome) for the HTML report
- GitHub Actions for CI

## How to run

Requires Node.js 20+.

```bash
npm install

npm test                # full suite, headless
npm run test:smoke      # only @smoke tests
npm run test:regression # only @regression tests
npm run open            # interactive Cypress runner

npm run typecheck       # TypeScript check, no tests
npm run report          # build the merged HTML report from the last run
```

## How to read the report

After a run, `npm run report` merges the per-spec results into one file:

`cypress/reports/html/report.html`

Open it in a browser. It shows pass/fail totals, each suite and test with its duration, and the error plus an embedded screenshot for any failure. In CI the same folder is uploaded as the **cypress-report** artefact on each workflow run (Actions tab, open the run, Artifacts section).

## Project layout

```
cypress/
  e2e/        test specs (login, inventory, cart, checkout, problem-user)
  pages/      page objects: one class per screen, all selectors live here
  fixtures/   test data: demo users, products, checkout details
  support/    custom commands (cy.login, cy.getByTest), their types, setup
cypress.config.ts      base URL, retries, video off, reporter
.github/workflows/     CI pipeline
```

## CI

`.github/workflows/ci.yml` runs on every push and pull request: install, type-check, run the full suite, build the merged report, upload it as an artefact.

## Notes

- Tests run in headless mode with up to 2 retries in `cypress run`, to absorb network blips against a public site.
- No video is recorded; screenshots are kept for failures only.

## Licence

[MIT](LICENSE) © 2026 Mohammed Samad
