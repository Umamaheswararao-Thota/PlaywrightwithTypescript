# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Shadowdom.spec.ts >> shadow dom
- Location: tests\Shadowdom.spec.ts:7:1

# Error details

```
TimeoutError: locator.fill: Timeout 10000ms exceeded.
Call log:
  - waiting for locator('#input')

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - 'heading "Error: Server Error" [level=1] [ref=e2]'
  - heading "The service you requested is not available yet. Please try again in 30 seconds." [level=2] [ref=e3]:
    - text: The service you requested is not available yet.
    - paragraph [ref=e4]: Please try again in 30 seconds.
  - heading [level=2]
```

# Test source

```ts
  1  | /*
  2  | All locators in Playwright by default work with elements in Shadow DOM. 
  3  | The exceptions are:
  4  | Locating by XPath does not pierce shadow roots.
  5  | */
  6  | import { test, expect } from "@playwright/test";
  7  | test('shadow dom', async ({ page }) => {
  8  |     await page.goto("https://books-pwakit.appspot.com/")
> 9  |     await page.locator('#input').fill("Playwright automation", { timeout: 10000 });
     |                                  ^ TimeoutError: locator.fill: Timeout 10000ms exceeded.
  10 |     await page.keyboard.press("Enter");
  11 |     await page.waitForLoadState();
  12 |     const booksFound = await page.locator('h2.title').all();
  13 |     console.log("Books Found:", booksFound.length)
  14 |     expect(booksFound.length).toBe(20);
  15 | 
  16 | })
  17 | 
  18 | test('shadow dom2', async ({ page }) => {
  19 |     await page.goto("https://shop.polymer-project.org/")
  20 |     await page.locator("a[aria-label=\"Men's Outerwear Shop Now\"]").click();
  21 |     await page.waitForLoadState();
  22 |     const productsfound = await page.locator('div.title').all();
  23 |     console.log("Number of products found:", productsfound.length);
  24 |     expect(productsfound.length).toBe(16);
  25 |      await page.waitForLoadState();
  26 |       
  27 | })
  28 | 
  29 | 
```