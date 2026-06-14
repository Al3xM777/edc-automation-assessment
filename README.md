# EDC Automation Assessment

This repository contains Playwright tests for the EDC website using a Page Object Model structure.

## Project Structure

- `playwright.config.ts` — Playwright configuration
- `package.json` — npm scripts and dependencies
- `src/tests/edc.spec.ts` — test definitions
- `src/pages/edcHome.page.ts` — page object for the home page
- `src/pages/aboutUs.page.ts` — page object for the About Us page
- `test-results/screenshots/` — generated screenshots from test runs

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Ensure Playwright browsers are installed if needed:

   ```bash
   npx playwright install
   ```

## Run Tests

Execute the test suite with:

```bash
npm test
```

To run the tests with a specific config or file directly:

```bash
npx playwright test src/tests/edc.spec.ts --config=playwright.config.ts --workers=1
```

## Results

- Test results are stored in the default Playwright report location
- Screenshots are saved to `test-results/screenshots`
