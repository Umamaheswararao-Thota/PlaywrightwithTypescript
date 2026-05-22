// code gen generated steps
import { test, expect } from '@playwright/test';
// Cmd: npx playwright codegen <url> - to launch website
// 1. Browser window -> real browser instance(click,fill, etc)
// 2. Playwright inspector window -> record your actions,generate code
// 3. code generation,best locators, locators, customize the code 

test('test', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  await page.getByRole('link', { name: 'Get started' }).click();
  await expect(page.getByLabel('Breadcrumbs').getByText('Getting Started')).toBeVisible();
  await page.getByRole('button', { name: 'Search (Ctrl+K)' }).click();
  await page.getByRole('searchbox', { name: 'Search' }).fill('timeouts');
  await page.getByRole('option', { name: 'Timeouts', exact: true }).getByRole('link').click();
  await expect(page.locator('h1')).toContainText('Timeouts');
  await expect(page.getByRole('article')).toMatchAriaSnapshot(`- cell "Expect timeout"`);
  await page.goto('https://playwright.dev/');
  await page.getByRole('link', { name: 'Get started' }).click();
  await page.getByRole('button', { name: 'Playwright Test' }).click();
  await page.getByRole('link', { name: 'Accessibility testing' }).click();
  await page.getByRole('heading', { name: 'Configuring axe to scan a' }).click();
  await expect(page.getByRole('heading', { name: 'Example accessibility' })).toBeVisible();
  await page.getByRole('heading', { name: 'Scanning an entire pageDirect' }).click();
  await page.getByRole('link', { name: 'API testing' }).click();
  await page.getByRole('heading', { name: 'Reusing authentication' }).click();
});

// demo blaze page
test('test1', async ({ page }) => {
  await page.goto('https://www.demoblaze.com/index.html');
  await expect(page.getByRole('link', { name: 'PRODUCT STORE' })).toBeVisible();
  await expect(page.locator('#nava')).toMatchAriaSnapshot(`
    - link "PRODUCT STORE":
      - /url: index.html
      - img
    `);
  await page.getByRole('link', { name: 'Log in' }).click();
  await page.locator('#loginusername').fill('pavanol');
  await page.locator('#loginpassword').fill('test@123');
  await page.getByRole('button', { name: 'Log in' }).click();
  await expect(page.getByRole('link', { name: 'Log out' })).toBeVisible();
  await expect(page.locator('#nameofuser')).toContainText('Welcome pavanol');
});
