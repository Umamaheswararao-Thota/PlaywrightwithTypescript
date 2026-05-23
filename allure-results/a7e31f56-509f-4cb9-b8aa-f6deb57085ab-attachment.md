# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Allure_Report.spec.ts >> search test
- Location: tests\Allure_Report.spec.ts:58:1

# Error details

```
Error: Playwright Test did not expect test.afterEach() to be called here.
Most common reasons include:
- You are calling test.afterEach() in a configuration file.
- You are calling test.afterEach() in a file that is imported by the configuration file.
- You have two different versions of @playwright/test. This usually happens
  when one of the dependencies in your package.json depends on @playwright/test.
```

# Page snapshot

```yaml
- generic [ref=e2]:
  - generic [ref=e3]:
    - generic [ref=e4]:
      - link "Tricentis Demo Web Shop" [ref=e6] [cursor=pointer]:
        - /url: /
        - img "Tricentis Demo Web Shop" [ref=e7]
      - list [ref=e10]:
        - listitem [ref=e11]:
          - link "Register" [ref=e12] [cursor=pointer]:
            - /url: /register
        - listitem [ref=e13]:
          - link "Log in" [ref=e14] [cursor=pointer]:
            - /url: /login
        - listitem [ref=e15]:
          - link "Shopping cart (0)" [ref=e16] [cursor=pointer]:
            - /url: /cart
            - generic [ref=e17]: Shopping cart
            - generic [ref=e18]: (0)
        - listitem [ref=e19]:
          - link "Wishlist (0)" [ref=e20] [cursor=pointer]:
            - /url: /wishlist
            - generic [ref=e21]: Wishlist
            - generic [ref=e22]: (0)
      - generic [ref=e24]:
        - status [ref=e25]
        - textbox [ref=e26]: Search store
        - button "Search" [ref=e27] [cursor=pointer]
    - list [ref=e29]:
      - listitem [ref=e30]:
        - link "Books" [ref=e31] [cursor=pointer]:
          - /url: /books
      - listitem [ref=e32]:
        - link "Computers" [ref=e33] [cursor=pointer]:
          - /url: /computers
      - listitem [ref=e34]:
        - link "Electronics" [ref=e35] [cursor=pointer]:
          - /url: /electronics
      - listitem [ref=e36]:
        - link "Apparel & Shoes" [ref=e37] [cursor=pointer]:
          - /url: /apparel-shoes
      - listitem [ref=e38]:
        - link "Digital downloads" [ref=e39] [cursor=pointer]:
          - /url: /digital-downloads
      - listitem [ref=e40]:
        - link "Jewelry" [ref=e41] [cursor=pointer]:
          - /url: /jewelry
      - listitem [ref=e42]:
        - link "Gift Cards" [ref=e43] [cursor=pointer]:
          - /url: /gift-cards
    - generic:
      - generic [ref=e44]:
        - generic [ref=e45]:
          - strong [ref=e47]: Categories
          - list [ref=e49]:
            - listitem [ref=e50]:
              - link "Books" [ref=e51] [cursor=pointer]:
                - /url: /books
            - listitem [ref=e52]:
              - link "Computers" [ref=e53] [cursor=pointer]:
                - /url: /computers
            - listitem [ref=e54]:
              - link "Electronics" [ref=e55] [cursor=pointer]:
                - /url: /electronics
            - listitem [ref=e56]:
              - link "Apparel & Shoes" [ref=e57] [cursor=pointer]:
                - /url: /apparel-shoes
            - listitem [ref=e58]:
              - link "Digital downloads" [ref=e59] [cursor=pointer]:
                - /url: /digital-downloads
            - listitem [ref=e60]:
              - link "Jewelry" [ref=e61] [cursor=pointer]:
                - /url: /jewelry
            - listitem [ref=e62]:
              - link "Gift Cards" [ref=e63] [cursor=pointer]:
                - /url: /gift-cards
        - generic [ref=e64]:
          - strong [ref=e66]: Manufacturers
          - list [ref=e68]:
            - listitem [ref=e69]:
              - link "Tricentis" [ref=e70] [cursor=pointer]:
                - /url: /tricentis
        - generic [ref=e71]:
          - strong [ref=e73]: Newsletter
          - generic [ref=e75]:
            - text: "Sign up for our newsletter:"
            - textbox [ref=e77]
            - button "Subscribe" [ref=e79] [cursor=pointer]
      - generic [ref=e81]:
        - heading "Search" [level=1] [ref=e83]
        - generic [ref=e84]:
          - generic [ref=e86]:
            - generic [ref=e87]:
              - generic [ref=e88]:
                - generic [ref=e89]: "Search keyword:"
                - textbox "Search keyword:" [ref=e90]: laptop
              - generic [ref=e91]:
                - checkbox "Advanced search" [ref=e92]
                - generic [ref=e93]: Advanced search
            - button "Search" [ref=e95] [cursor=pointer]
          - generic [ref=e96]:
            - generic [ref=e97]:
              - text: View as
              - combobox [ref=e98]:
                - option "Grid" [selected]
                - option "List"
            - generic [ref=e99]:
              - text: Sort by
              - combobox [ref=e100]:
                - option "Position" [selected]
                - 'option "Name: A to Z"'
                - 'option "Name: Z to A"'
                - 'option "Price: Low to High"'
                - 'option "Price: High to Low"'
                - option "Created on"
            - generic [ref=e101]:
              - text: Display
              - combobox [ref=e102]:
                - option "4"
                - option "8" [selected]
                - option "12"
              - text: per page
          - generic [ref=e106]:
            - link "Picture of 14.1-inch Laptop" [ref=e108] [cursor=pointer]:
              - /url: /141-inch-laptop
              - img "Picture of 14.1-inch Laptop" [ref=e109]
            - generic [ref=e110]:
              - heading "14.1-inch Laptop" [level=2] [ref=e111]:
                - link "14.1-inch Laptop" [ref=e112] [cursor=pointer]:
                  - /url: /141-inch-laptop
              - generic "1631 review(s)" [ref=e113]
              - generic [ref=e116]:
                - generic [ref=e118]: "1590.00"
                - button "Add to cart" [ref=e120] [cursor=pointer]
  - generic [ref=e121]:
    - generic [ref=e122]:
      - generic [ref=e123]:
        - heading "Information" [level=3] [ref=e124]
        - list [ref=e125]:
          - listitem [ref=e126]:
            - link "Sitemap" [ref=e127] [cursor=pointer]:
              - /url: /sitemap
          - listitem [ref=e128]:
            - link "Shipping & Returns" [ref=e129] [cursor=pointer]:
              - /url: /shipping-returns
          - listitem [ref=e130]:
            - link "Privacy Notice" [ref=e131] [cursor=pointer]:
              - /url: /privacy-policy
          - listitem [ref=e132]:
            - link "Conditions of Use" [ref=e133] [cursor=pointer]:
              - /url: /conditions-of-use
          - listitem [ref=e134]:
            - link "About us" [ref=e135] [cursor=pointer]:
              - /url: /about-us
          - listitem [ref=e136]:
            - link "Contact us" [ref=e137] [cursor=pointer]:
              - /url: /contactus
      - generic [ref=e138]:
        - heading "Customer service" [level=3] [ref=e139]
        - list [ref=e140]:
          - listitem [ref=e141]:
            - link "Search" [ref=e142] [cursor=pointer]:
              - /url: /search
          - listitem [ref=e143]:
            - link "News" [ref=e144] [cursor=pointer]:
              - /url: /news
          - listitem [ref=e145]:
            - link "Blog" [ref=e146] [cursor=pointer]:
              - /url: /blog
          - listitem [ref=e147]:
            - link "Recently viewed products" [ref=e148] [cursor=pointer]:
              - /url: /recentlyviewedproducts
          - listitem [ref=e149]:
            - link "Compare products list" [ref=e150] [cursor=pointer]:
              - /url: /compareproducts
          - listitem [ref=e151]:
            - link "New products" [ref=e152] [cursor=pointer]:
              - /url: /newproducts
      - generic [ref=e153]:
        - heading "My account" [level=3] [ref=e154]
        - list [ref=e155]:
          - listitem [ref=e156]:
            - link "My account" [ref=e157] [cursor=pointer]:
              - /url: /customer/info
          - listitem [ref=e158]:
            - link "Orders" [ref=e159] [cursor=pointer]:
              - /url: /customer/orders
          - listitem [ref=e160]:
            - link "Addresses" [ref=e161] [cursor=pointer]:
              - /url: /customer/addresses
          - listitem [ref=e162]:
            - link "Shopping cart" [ref=e163] [cursor=pointer]:
              - /url: /cart
          - listitem [ref=e164]:
            - link "Wishlist" [ref=e165] [cursor=pointer]:
              - /url: /wishlist
      - generic [ref=e166]:
        - heading "Follow us" [level=3] [ref=e167]
        - list [ref=e168]:
          - listitem [ref=e169]:
            - link "Facebook" [ref=e170] [cursor=pointer]:
              - /url: http://www.facebook.com/nopCommerce
          - listitem [ref=e171]:
            - link "Twitter" [ref=e172] [cursor=pointer]:
              - /url: https://twitter.com/nopCommerce
          - listitem [ref=e173]:
            - link "RSS" [ref=e174] [cursor=pointer]:
              - /url: /news/rss/1
          - listitem [ref=e175]:
            - link "YouTube" [ref=e176] [cursor=pointer]:
              - /url: http://www.youtube.com/user/nopCommerce
          - listitem [ref=e177]:
            - link "Google+" [ref=e178] [cursor=pointer]:
              - /url: https://plus.google.com/+nopcommerce
    - generic [ref=e179]:
      - text: Powered by
      - link "nopCommerce" [ref=e180] [cursor=pointer]:
        - /url: http://www.nopcommerce.com/
    - generic [ref=e181]: Copyright © 2026 Tricentis Demo Web Shop. All rights reserved.
```

# Test source

```ts
  1  | 
  2  | import { test, expect } from '@playwright/test';
  3  | import * as allure from "allure-js-commons";
  4  | 
  5  | test("Basic Authentication Test", async ({ page }) => {
  6  |   // Metadata for the report
  7  |   await allure.description("This test verifies user login with valid credentials.");
  8  |   await allure.owner("QA Team");
  9  |   await allure.severity("critical");
  10 |   await allure.feature("Authentication");
  11 |   await allure.story("Valid Login");
  12 |   //await allure.tags("Smoke", "Auth");
  13 |   // await allure.issue("BUG-123", "https://example.com");
  14 | 
  15 |   await allure.step("Navigate to Login Page", async () => {
  16 |     await page.goto('https://www.saucedemo.com/');
  17 |   });
  18 | 
  19 |   await allure.step("Enter Credentials", async () => {
  20 |     // Username 
  21 |     await page.getByRole('textbox',{name:'Username'}).fill('standard_user');
  22 |     // Password
  23 |     await page.getByRole('textbox',{name:'Password'}).fill('secret_sauce');
  24 |     // Add parameters to the report
  25 |     await allure.parameter("Username", "standard_user"); // Parameters appear in report
  26 |     await allure.parameter("Password", "secret_sauce"); // Parameters appear in report
  27 |   });
  28 | 
  29 |   await allure.step("Submit Login", async () => {
  30 |     // Click the login button
  31 |     await page.getByText('Login').click();
  32 |   });
  33 | 
  34 |   await allure.step("Verify URL", async () => {
  35 |     // Assertion to verify successful login
  36 |     await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
  37 |     await expect(page).toHaveTitle(/Swag Labs/);
  38 | 
  39 |   });
  40 | 
  41 | });
  42 | 
  43 | // Launching the demowebshop app before each test
  44 | test.beforeEach('launching app', async ({ page }) => {
  45 | 
  46 |     await page.goto("https://demowebshop.tricentis.com/")
  47 | })
  48 | 
  49 | // Test case to verify the logo is visible on the page
  50 | test('logotest', async ({ page }) => {
  51 |     await expect(page.locator("img[alt='Tricentis Demo Web Shop']")).toBeVisible();
  52 | });
  53 | // Test case to verify the title of the page
  54 | test('title test', async ({ page }) => {
  55 |     expect(await page.title()).toContain("Demo Web Shop");
  56 | });
  57 | // Test case to verify the search functionality
  58 | test('search test', async ({ page }) => {
  59 |     await page.locator('#small-searchterms').fill("laptop");  // fill the text in search box
  60 |     await page.locator("input[value='Search']").click();      // click on the button
  61 |     await expect.soft(page.locator('h2 a').nth(0)).toContainText("laptop", { ignoreCase: true });
  62 |   // Closing the app after each test
> 63 |   test.afterEach('closing app', async ({ page }) => {
     |        ^ Error: Playwright Test did not expect test.afterEach() to be called here.
  64 |   await page.close();
  65 | });
  66 | 
  67 | });
  68 | 
  69 | 
  70 | 
  71 | 
  72 | 
```