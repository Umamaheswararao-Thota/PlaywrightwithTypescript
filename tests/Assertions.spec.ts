 // Hard Assertions in Playwright:
// In Playwright, hard assertions are the default behavior when using the expect() function. 
// If an assertion fails, it will immediately stop the execution of the test and mark it as failed. 
// This is useful for critical checks where you want to ensure that certain conditions are met before proceeding with the rest of the test.
import { test, expect } from '@playwright/test';

test('Playwright Assertions Demo', async ({ page }) => {
  await page.goto('https://demowebshop.tricentis.com/');

  // 1. Auto-retrying assertion (automatically retries until it passes or times out)
  await expect(page).toHaveURL("https://demowebshop.tricentis.com/"); // waits for correct URL

  // Auto-retry: waits for the element to be visible and have the expected text
  await expect(page.locator('text=Welcome to our store')).toBeVisible();
  await expect(page.locator("div[class='product-grid home-page-product-grid'] strong")).toHaveText('Featured products');

  // 2. Non-retrying assertion (executes immediately, no retry)
  const title = await page.title();
  expect(title.includes('Demo Web Shop')).toBeTruthy(); // no auto-retry

  const welcometext = await page.locator('text=Welcome to our store').textContent();
  expect(welcometext).toContain('Welcome'); // non-retrying

  // 3. Negating matcher(applicable for both auto-retrying & Non-retrying assertions)
  await expect(page.locator('text=Welcome to our store')).not.toBeVisible(); // auto-retry
  expect(welcometext).not.toContain('Welcome'); // no auto-retry

  // await page.waitForTimeout(5000);

});

// Soft Assertions in Playwright:
test('Soft assertion example', async ({ page }) => {
  await page.goto('https://example.com');
  // These will NOT stop the test if they fail
  await expect.soft(page.getByTestId('status')).toHaveText('Success');
  await expect.soft(page.getByTestId('eta')).toHaveText('1 day');
  // The test continues to next steps
  await page.getByRole('link', { name: 'Next Page' }).click({timeout: 5000});
  // You can still use hard assertions for critical checks
  await expect(page.getByRole('heading')).toBeVisible();
});

/* Key Characteristics:
Outcome: If any soft assertion fails, the entire test is marked as failed once it completes, 
even if all subsequent steps pass.
Custom Messages: You can include custom error messages to make failures easier to debug in reports.
typescript:
expect.soft(value, 'Custom error message').toBe(expectedValue);
Platform Restriction: Soft assertions only work when using the Playwright Test runner; 
they are not supported in other environments like Cucumber without specific workarounds
*/

/* Advanced Usage & Flow Control:
Checking for Failures Mid-Test: If you want to stop execution only if
 previous soft assertions have failed, you can check test.info().errors.
 typescript// Stop if any previous soft asserts failed
  expect(test.info().errors).toHaveLength(0); */

/*  Global Configuration: You can configure a custom expect instance that always performs soft 
 assertions by using expect.configure.
  typescript:
  const softExpect = expect.configure({ soft: true });
  await softExpect(locator).toHaveText('Submit'); */

/*   When to Use:
  Use Case Recommended     Assertion Type
  Comprehensive UI Checks  Soft Assertions: Verify multiple independent fields on a single page 
                            (e.g., form fields or dashboard summaries) in one go.
  Critical Logic/Pre-requisites Hard Assertions: Use for steps like login or navigation that must 
                                 succeed for the rest of the test to make sense.
  Production Monitoring      Soft Assertions: Useful for gathering data (like performance benchmarks)
                              without killing the check entirely. */