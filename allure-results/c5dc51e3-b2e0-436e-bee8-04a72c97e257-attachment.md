# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: filtering-locators.spec.ts >> Part 3: Filtering Locators >> should filter for products that are "In Stock"
- Location: tests\filtering-locators.spec.ts:36:3

# Error details

```
Error: page.goto: net::ERR_CONNECTION_REFUSED at http://localhost:8080/playwright-automation-mastery-series/demo.html
Call log:
  - navigating to "http://localhost:8080/playwright-automation-mastery-series/demo.html", waiting until "load"

```

# Test source

```ts
  1  | // This test suite focuses on filtering locators in a web application using Playwright's testing framework.
  2  | // It includes tests that demonstrate how to filter locators based on specific criteria, such as text content or nested elements.
  3  | // The tests navigate to a demo page, locate product cards, and filter them to find products that are "Out of Stock" or "In Stock".
  4  | // Assertions are made to verify the visibility,text content,and button states of the filtered products.
  5  | import { test, expect } from '@playwright/test';
  6  | 
  7  | // Define the base URL for your demo HTML file
  8  | // IMPORTANT: Replace this with your actual GitHub Pages URL or local server URL
  9  | const DEMO_PAGE_URL = 'http://localhost:8080/playwright-automation-mastery-series/demo.html';
  10 | 
  11 | test.describe('Part 3: Filtering Locators', () => {
  12 | 
  13 |   test.beforeEach(async ({ page }) => {
> 14 |     await page.goto(DEMO_PAGE_URL);
     |                ^ Error: page.goto: net::ERR_CONNECTION_REFUSED at http://localhost:8080/playwright-automation-mastery-series/demo.html
  15 |   });
  16 | 
  17 |   test('should filter for the "Out of Stock" product card', async ({ page }) => {
  18 |     // Locate all product cards first
  19 |     const allProductCards = page.locator('.product-card');
  20 |     await expect(allProductCards).toHaveCount(4); // Verify we found all 4 initially
  21 |     console.log('Located all product cards.');
  22 | 
  23 |     // Filter the product cards to find the one with "Out of Stock" text
  24 |     const outOfStockProduct = allProductCards.filter({ hasText: 'Out of Stock' });
  25 |     await expect(outOfStockProduct).toBeVisible();
  26 |     await expect(outOfStockProduct).toHaveText(/Super Gadget/);
  27 |     await expect(outOfStockProduct).toHaveClass(/out-of-stock/);
  28 |     console.log('Filtered and found "Out of Stock" product.');
  29 | 
  30 |     // Further assert that its button is disabled
  31 |     const addToCartButton = outOfStockProduct.locator('button.add-to-cart-btn');
  32 |     await expect(addToCartButton).toBeDisabled();
  33 |     console.log('Confirmed "Out of Stock" product button is disabled.');
  34 |   });
  35 | 
  36 |   test('should filter for products that are "In Stock"', async ({ page }) => {
  37 |     // Locate all product cards
  38 |     const allProductCards = page.locator('.product-card');
  39 | 
  40 |     // Filter to find products that have the text "In Stock" AND are not "Out of Stock"
  41 |     // Using an inner locator for hasText for a more robust filter
  42 |     const inStockProducts = allProductCards.filter({
  43 |       has: page.locator('p.product-status:has-text("In Stock")')
  44 |     });
  45 | 
  46 |     await expect(inStockProducts).toHaveCount(2); // Should find Awesome Widget and Basic Tool
  47 |     await expect(inStockProducts.first()).toHaveText(/Awesome Widget/);
  48 |     await expect(inStockProducts.last()).toHaveText(/Basic Tool/);
  49 |     console.log('Filtered and found "In Stock" products.');
  50 |   });
  51 | 
  52 | });
  53 | 
```