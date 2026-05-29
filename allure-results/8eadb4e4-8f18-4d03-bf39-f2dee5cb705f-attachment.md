# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: paramtest-json.spec.ts >> searching items >> search test for monitor
- Location: tests\paramtest-json.spec.ts:74:9

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: locator('h2 a').first()
Expected substring: "monitor"
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "soft toContainText" with timeout 5000ms
  - waiting for locator('h2 a').first()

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
                - textbox "Search keyword:" [ref=e90]: monitor
              - generic [ref=e91]:
                - checkbox "Advanced search" [ref=e92]
                - generic [ref=e93]: Advanced search
            - button "Search" [ref=e95] [cursor=pointer]
          - strong [ref=e97]: No products were found that matched your criteria.
  - generic [ref=e98]:
    - generic [ref=e99]:
      - generic [ref=e100]:
        - heading "Information" [level=3] [ref=e101]
        - list [ref=e102]:
          - listitem [ref=e103]:
            - link "Sitemap" [ref=e104] [cursor=pointer]:
              - /url: /sitemap
          - listitem [ref=e105]:
            - link "Shipping & Returns" [ref=e106] [cursor=pointer]:
              - /url: /shipping-returns
          - listitem [ref=e107]:
            - link "Privacy Notice" [ref=e108] [cursor=pointer]:
              - /url: /privacy-policy
          - listitem [ref=e109]:
            - link "Conditions of Use" [ref=e110] [cursor=pointer]:
              - /url: /conditions-of-use
          - listitem [ref=e111]:
            - link "About us" [ref=e112] [cursor=pointer]:
              - /url: /about-us
          - listitem [ref=e113]:
            - link "Contact us" [ref=e114] [cursor=pointer]:
              - /url: /contactus
      - generic [ref=e115]:
        - heading "Customer service" [level=3] [ref=e116]
        - list [ref=e117]:
          - listitem [ref=e118]:
            - link "Search" [ref=e119] [cursor=pointer]:
              - /url: /search
          - listitem [ref=e120]:
            - link "News" [ref=e121] [cursor=pointer]:
              - /url: /news
          - listitem [ref=e122]:
            - link "Blog" [ref=e123] [cursor=pointer]:
              - /url: /blog
          - listitem [ref=e124]:
            - link "Recently viewed products" [ref=e125] [cursor=pointer]:
              - /url: /recentlyviewedproducts
          - listitem [ref=e126]:
            - link "Compare products list" [ref=e127] [cursor=pointer]:
              - /url: /compareproducts
          - listitem [ref=e128]:
            - link "New products" [ref=e129] [cursor=pointer]:
              - /url: /newproducts
      - generic [ref=e130]:
        - heading "My account" [level=3] [ref=e131]
        - list [ref=e132]:
          - listitem [ref=e133]:
            - link "My account" [ref=e134] [cursor=pointer]:
              - /url: /customer/info
          - listitem [ref=e135]:
            - link "Orders" [ref=e136] [cursor=pointer]:
              - /url: /customer/orders
          - listitem [ref=e137]:
            - link "Addresses" [ref=e138] [cursor=pointer]:
              - /url: /customer/addresses
          - listitem [ref=e139]:
            - link "Shopping cart" [ref=e140] [cursor=pointer]:
              - /url: /cart
          - listitem [ref=e141]:
            - link "Wishlist" [ref=e142] [cursor=pointer]:
              - /url: /wishlist
      - generic [ref=e143]:
        - heading "Follow us" [level=3] [ref=e144]
        - list [ref=e145]:
          - listitem [ref=e146]:
            - link "Facebook" [ref=e147] [cursor=pointer]:
              - /url: http://www.facebook.com/nopCommerce
          - listitem [ref=e148]:
            - link "Twitter" [ref=e149] [cursor=pointer]:
              - /url: https://twitter.com/nopCommerce
          - listitem [ref=e150]:
            - link "RSS" [ref=e151] [cursor=pointer]:
              - /url: /news/rss/1
          - listitem [ref=e152]:
            - link "YouTube" [ref=e153] [cursor=pointer]:
              - /url: http://www.youtube.com/user/nopCommerce
          - listitem [ref=e154]:
            - link "Google+" [ref=e155] [cursor=pointer]:
              - /url: https://plus.google.com/+nopcommerce
    - generic [ref=e156]:
      - text: Powered by
      - link "nopCommerce" [ref=e157] [cursor=pointer]:
        - /url: http://www.nopcommerce.com/
    - generic [ref=e158]: Copyright © 2026 Tricentis Demo Web Shop. All rights reserved.
```

# Test source

```ts
  1   | // This file demonstrates how to perform data-driven testing using Playwright by reading test data 
  2   | // from a JSON file.
  3   | // The test reads login credentials and their validity from a JSON file, then iterates through each 
  4   | // set of credentials to perform login tests on a demo web shop.
  5   | // For valid credentials, it checks that the logout link is visible, indicating a successful login. 
  6   | // invalid creds, it checks that an error message is displayed and user remains on the login page.
  7   | 
  8   | import { test, expect } from '@playwright/test';
  9   | import fs from 'fs';
  10  | 
  11  | //Reading data from json
  12  | const jsonPath = "testdata/data.json";
  13  | const loginData: any = JSON.parse(fs.readFileSync(jsonPath, 'utf-8'));
  14  | 
  15  | //main test
  16  | test.describe('Login data driven test', async () => {
  17  | 
  18  |     for (const { email, password, validity } of loginData) {
  19  |         test(`Login test with email: "${email}" and password: "${password}"`, async ({ page }) => {
  20  |             await page.goto('https://demowebshop.tricentis.com/login');
  21  | 
  22  |             // Fill login form
  23  |             await page.locator('#Email').fill(email);
  24  |             await page.locator('#Password').fill(password);
  25  |             await page.locator('input[value="Log in"]').click();
  26  | 
  27  |             if (validity.toLowerCase() === 'valid') {
  28  |                 // Assert logout link is visible - indicates successful login
  29  |                 const logoutLink = page.locator('a[href="/logout"]');
  30  |                 await expect(logoutLink).toBeVisible({ timeout: 5000 });
  31  |             } else {
  32  |                 // Assert error message is visible
  33  |                 const errorMessage = page.locator('.validation-summary-errors');
  34  |                 await expect(errorMessage).toBeVisible({ timeout: 5000 });
  35  | 
  36  |                 // Assert user is still on the login page
  37  |                 await expect(page).toHaveURL('https://demowebshop.tricentis.com/login');
  38  |             }
  39  |         });
  40  |     }
  41  | 
  42  | });
  43  | 
  44  | //testdata
  45  | const searchItems: string[] = ['laptop', 'Gift card', 'smartphone', 'monitor'];
  46  | 
  47  | //using for-of loop
  48  | /*for(const item of searchItems)
  49  | {
  50  | test(`search test for ${item}`,async ({ page }) => {
  51  |         await page.goto('https://demowebshop.tricentis.com/');
  52  |         await page.locator('#small-searchterms').fill(item);  // fill teh text in search box
  53  |         await page.locator("input[value='Search']").click();      // click on the button
  54  |         await expect.soft(page.locator('h2 a').nth(0)).toContainText(item, { ignoreCase: true });  //  check if results appear
  55  |     });
  56  | }
  57  | */
  58  | 
  59  | //using forEach function
  60  | /*searchItems.forEach((item)=>{
  61  |     test(`search test for ${item}`,async ({ page }) => {
  62  |             await page.goto('https://demowebshop.tricentis.com/');
  63  |             await page.locator('#small-searchterms').fill(item);  // fill teh text in search box
  64  |             await page.locator("input[value='Search']").click();      // click on the button
  65  |             await expect.soft(page.locator('h2 a').nth(0)).toContainText(item, { ignoreCase: true });  //  check if results appear
  66  |         });
  67  | 
  68  | })
  69  | */
  70  | 
  71  | //describe
  72  | test.describe("searching items", async () => {
  73  |     searchItems.forEach((item) => {
  74  |         test(`search test for ${item}`, async ({ page }) => {
  75  |             await page.goto('https://demowebshop.tricentis.com/');
  76  |             await page.locator('#small-searchterms').fill(item);  // fill teh text in search box
  77  |             await page.locator("input[value='Search']").click();      // click on the button
> 78  |             await expect.soft(page.locator('h2 a').nth(0)).toContainText(item, { ignoreCase: true });  //  check if results appear
      |                                                            ^ Error: expect(locator).toContainText(expected) failed
  79  |         });
  80  | 
  81  |     })
  82  | 
  83  | 
  84  | })
  85  | 
  86  | 
  87  | //testdata
  88  | const loginTestData: string[][] = [
  89  |     ["laura.taylor1234@example.com", "test123", "valid"],
  90  |     ["invaliduser@example.com", "test321", "invalid"],
  91  |     ["validuser@example.com", "testxyz", "invalid"],
  92  |     ["", "", "invalid"],
  93  | ];
  94  | 
  95  | /* for (const [email, password, validity] of loginTestData) {
  96  | 
  97  |     test.describe('Login data driven test', async () => {
  98  | 
  99  |          test(`Login test for ${email} and ${password}`, async ({ page }) => {
  100 | 
  101 |             await page.goto('https://demowebshop.tricentis.com/login');
  102 | 
  103 |             // Fill login form
  104 |              await page.locator('#Email').fill(email);
  105 |              await page.locator('#Password').fill(password);
  106 |             await page.locator('input[value="Log in"]').click();
  107 | 
  108 |             if (validity.toLowerCase() === 'valid') {
  109 |                 // Assert logout link is visible - indicates successful login
  110 |                 const logoutLink = page.locator('a[href="/logout"]');
  111 |                 await expect(logoutLink).toBeVisible({ timeout: 5000 });
  112 | 
  113 |             } else {
  114 |                 // Assert error message is visible
  115 |                 const errorMessage = page.locator('.validation-summary-errors');
  116 |                 await expect(errorMessage).toBeVisible({ timeout: 5000 });
  117 | 
  118 |                 // Assert user is still on the login page
  119 |                 await expect(page).toHaveURL('https://demowebshop.tricentis.com/login');
  120 |             }
  121 | 
  122 |         })
  123 |     }) 
  124 | 
  125 | }; */
  126 | 
  127 | 
  128 | 
  129 | 
  130 | 
  131 | 
  132 | 
```