# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Assertions.spec.ts >> Soft assertion example
- Location: tests\Assertions.spec.ts:33:1

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator: getByTestId('status')
Expected: "Success"
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "soft toHaveText" with timeout 5000ms
  - waiting for getByTestId('status')

```

```
Error: expect(locator).toHaveText(expected) failed

Locator: getByTestId('eta')
Expected: "1 day"
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "soft toHaveText" with timeout 5000ms
  - waiting for getByTestId('eta')

```

```
TimeoutError: locator.click: Timeout 5000ms exceeded.
Call log:
  - waiting for getByRole('link', { name: 'Next Page' })

```

# Page snapshot

```yaml
- generic [ref=e2]:
  - heading "Example Domain" [level=1] [ref=e3]
  - paragraph [ref=e4]: This domain is for use in documentation examples without needing permission. Avoid use in operations.
  - paragraph [ref=e5]:
    - link "Learn more" [ref=e6] [cursor=pointer]:
      - /url: https://iana.org/domains/example
```

# Test source

```ts
  1  |  // Hard Assertions in Playwright:
  2  | // In Playwright, hard assertions are the default behavior when using the expect() function. 
  3  | // If an assertion fails, it will immediately stop the execution of the test and mark it as failed. 
  4  | // This is useful for critical checks where you want to ensure that certain conditions are met before proceeding with the rest of the test.
  5  | import { test, expect } from '@playwright/test';
  6  | 
  7  | test('Playwright Assertions Demo', async ({ page }) => {
  8  |   await page.goto('https://demowebshop.tricentis.com/');
  9  | 
  10 |   // 1. Auto-retrying assertion (automatically retries until it passes or times out)
  11 |   await expect(page).toHaveURL("https://demowebshop.tricentis.com/"); // waits for correct URL
  12 | 
  13 |   // Auto-retry: waits for the element to be visible and have the expected text
  14 |   await expect(page.locator('text=Welcome to our store')).toBeVisible();
  15 |   await expect(page.locator("div[class='product-grid home-page-product-grid'] strong")).toHaveText('Featured products');
  16 | 
  17 |   // 2. Non-retrying assertion (executes immediately, no retry)
  18 |   const title = await page.title();
  19 |   expect(title.includes('Demo Web Shop')).toBeTruthy(); // no auto-retry
  20 | 
  21 |   const welcometext = await page.locator('text=Welcome to our store').textContent();
  22 |   expect(welcometext).toContain('Welcome'); // non-retrying
  23 | 
  24 |   // 3. Negating matcher(applicable for both auto-retrying & Non-retrying assertions)
  25 |   await expect(page.locator('text=Welcome to our store')).not.toBeVisible(); // auto-retry
  26 |   expect(welcometext).not.toContain('Welcome'); // no auto-retry
  27 | 
  28 |   // await page.waitForTimeout(5000);
  29 | 
  30 | });
  31 | 
  32 | // Soft Assertions in Playwright:
  33 | test('Soft assertion example', async ({ page }) => {
  34 |   await page.goto('https://example.com');
  35 |   // These will NOT stop the test if they fail
  36 |   await expect.soft(page.getByTestId('status')).toHaveText('Success');
  37 |   await expect.soft(page.getByTestId('eta')).toHaveText('1 day');
  38 |   // The test continues to next steps
> 39 |   await page.getByRole('link', { name: 'Next Page' }).click({timeout: 5000});
     |                                                       ^ TimeoutError: locator.click: Timeout 5000ms exceeded.
  40 |   // You can still use hard assertions for critical checks
  41 |   await expect(page.getByRole('heading')).toBeVisible();
  42 | });
  43 | 
  44 | /* Key Characteristics:
  45 | Outcome: If any soft assertion fails, the entire test is marked as failed once it completes, 
  46 | even if all subsequent steps pass.
  47 | Custom Messages: You can include custom error messages to make failures easier to debug in reports.
  48 | typescript:
  49 | expect.soft(value, 'Custom error message').toBe(expectedValue);
  50 | Platform Restriction: Soft assertions only work when using the Playwright Test runner; 
  51 | they are not supported in other environments like Cucumber without specific workarounds
  52 | */
  53 | 
  54 | /* Advanced Usage & Flow Control:
  55 | Checking for Failures Mid-Test: If you want to stop execution only if
  56 |  previous soft assertions have failed, you can check test.info().errors.
  57 |  typescript// Stop if any previous soft asserts failed
  58 |   expect(test.info().errors).toHaveLength(0); */
  59 | 
  60 | /*  Global Configuration: You can configure a custom expect instance that always performs soft 
  61 |  assertions by using expect.configure.
  62 |   typescript:
  63 |   const softExpect = expect.configure({ soft: true });
  64 |   await softExpect(locator).toHaveText('Submit'); */
  65 | 
  66 | /*   When to Use:
  67 |   Use Case Recommended     Assertion Type
  68 |   Comprehensive UI Checks  Soft Assertions: Verify multiple independent fields on a single page 
  69 |                             (e.g., form fields or dashboard summaries) in one go.
  70 |   Critical Logic/Pre-requisites Hard Assertions: Use for steps like login or navigation that must 
  71 |                                  succeed for the rest of the test to make sense.
  72 |   Production Monitoring      Soft Assertions: Useful for gathering data (like performance benchmarks)
  73 |                               without killing the check entirely. */
```