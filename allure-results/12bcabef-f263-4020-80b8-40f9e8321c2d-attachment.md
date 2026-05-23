# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Shadowdom.spec.ts >> shadow dom2
- Location: tests\Shadowdom.spec.ts:19:1

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 16
Received: 0
```

# Page snapshot

```yaml
- generic [ref=e2]:
  - text: SHOP
  - navigation [ref=e3]:
    - generic [ref=e4]:
      - generic:
        - generic:
          - generic:
            - link "SHOP Home" [ref=e5] [cursor=pointer]:
              - /url: /
              - text: SHOP
            - 'link "Shopping cart: 0 items" [ref=e7] [cursor=pointer]':
              - /url: /cart
              - 'button "Shopping cart: 0 items" [ref=e8]':
                - generic [ref=e9]:
                  - img
        - generic [ref=e12]:
          - generic:
            - link "Men's Outerwear" [ref=e15] [cursor=pointer]:
              - /url: /list/mens_outerwear
            - link "Ladies Outerwear" [ref=e18] [cursor=pointer]:
              - /url: /list/ladies_outerwear
            - link "Men's T-Shirts" [ref=e21] [cursor=pointer]:
              - /url: /list/mens_tshirts
            - link "Ladies T-Shirts" [ref=e24] [cursor=pointer]:
              - /url: /list/ladies_tshirts
  - main
  - contentinfo [ref=e25]:
    - link "Made by Polymer" [ref=e26] [cursor=pointer]:
      - /url: https://www.polymer-project.org/3.0/toolbox/
    - generic [ref=e27]: Demo Only
  - generic: Home, loaded
```

# Test source

```ts
  1  | /*
  2  | All locators in Playwright by default work with elements in Shadow DOM. 
  3  | The exceptions are:
  4  | Locating by XPath does not pierce shadow roots.
  5  | */
  6  | 
  7  | import { test, expect } from "@playwright/test";
  8  | test('shadow dom', async ({ page }) => {
  9  |     await page.goto("https://books-pwakit.appspot.com/")
  10 |     await page.locator('#input').fill("Playwright automation");
  11 |     await page.keyboard.press("Enter");
  12 |     await page.waitForLoadState();
  13 |     const booksFound = await page.locator('h2.title').all();
  14 |     console.log("Books Found:", booksFound.length)
  15 |     expect(booksFound.length).toBe(20);
  16 | 
  17 | })
  18 | 
  19 | test('shadow dom2', async ({ page }) => {
  20 |     await page.goto("https://shop.polymer-project.org/")
  21 |     await page.locator("a[aria-label=\"Men's Outerwear Shop Now\"]").click();
  22 |     await page.waitForLoadState();
  23 |     const productsfound = await page.locator('div.title').all();
  24 |     console.log("Number of products found:", productsfound.length);
> 25 |     expect(productsfound.length).toBe(16);
     |                                  ^ Error: expect(received).toBe(expected) // Object.is equality
  26 |      await page.waitForLoadState();
  27 |       
  28 | })
  29 | 
  30 | 
```