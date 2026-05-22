// This test verifies that the title of the Playwright website contains the word "Playwright" and 
// that the "Get started" link navigates to a page with a heading named "Installation". It uses 
// Playwright's testing framework to perform these checks by navigating to the website, interacting
//  with elements, and asserting expected outcomes.
import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
});

test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Click the get started link.
  await page.getByRole('link', { name: 'Get started' }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});
