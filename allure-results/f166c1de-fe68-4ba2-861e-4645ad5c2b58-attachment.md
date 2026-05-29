# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Tracing.spec.ts >> tracing test
- Location: tests\Tracing.spec.ts:20:1

# Error details

```
Error: tracing.start: Tracing has been already started
```

```
Error: locator.click: Test ended.
Call log:
  - waiting for getByRole('link', { name: 'Log in' })
    - locator resolved to <a href="#" id="login2" class="nav-link" data-toggle="modal" data-target="#logInModal">Log in</a>
  - attempting click action
    - waiting for element to be visible, enabled and stable
    - element is visible, enabled and stable
    - scrolling into view if needed
    - done scrolling
    - performing click action

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - text:             
  - navigation [ref=e2]:
    - link "PRODUCT STORE" [ref=e3] [cursor=pointer]:
      - /url: index.html
      - img [ref=e4]
      - text: PRODUCT STORE
    - list [ref=e6]:
      - listitem [ref=e7]:
        - link "Home (current)" [ref=e8] [cursor=pointer]:
          - /url: index.html
          - text: Home
          - generic [ref=e9]: (current)
      - listitem [ref=e10]:
        - link "Contact" [ref=e11] [cursor=pointer]:
          - /url: "#"
      - listitem [ref=e12]:
        - link "About us" [ref=e13] [cursor=pointer]:
          - /url: "#"
      - listitem [ref=e14]:
        - link "Cart" [ref=e15] [cursor=pointer]:
          - /url: cart.html
      - listitem [ref=e16]:
        - link "Log in" [ref=e17] [cursor=pointer]:
          - /url: "#"
      - listitem
      - listitem
      - listitem [ref=e18]:
        - link "Sign up" [ref=e19] [cursor=pointer]:
          - /url: "#"
    - generic [ref=e21]:
      - list [ref=e22]:
        - listitem [ref=e23] [cursor=pointer]
        - listitem [ref=e24] [cursor=pointer]
        - listitem [ref=e25] [cursor=pointer]
      - img "First slide" [ref=e28]
      - button "Previous" [ref=e29] [cursor=pointer]:
        - generic [ref=e31]: Previous
      - button "Next" [ref=e32] [cursor=pointer]:
        - generic [ref=e34]: Next
  - generic [ref=e36]:
    - generic [ref=e38]:
      - link "CATEGORIES" [ref=e39] [cursor=pointer]:
        - /url: ""
      - link "Phones" [ref=e40] [cursor=pointer]:
        - /url: "#"
      - link "Laptops" [ref=e41] [cursor=pointer]:
        - /url: "#"
      - link "Monitors" [ref=e42] [cursor=pointer]:
        - /url: "#"
    - list [ref=e45]:
      - listitem [ref=e46]:
        - button "Previous" [ref=e47]
      - listitem [ref=e48]:
        - button "Next" [ref=e49] [cursor=pointer]
  - generic [ref=e51]:
    - generic [ref=e54]:
      - heading "About Us" [level=4] [ref=e55]
      - paragraph [ref=e56]: We believe performance needs to be validated at every stage of the software development cycle and our open source compatible, massively scalable platform makes that a reality.
    - generic [ref=e59]:
      - heading "Get in Touch" [level=4] [ref=e60]
      - paragraph [ref=e61]: "Address: 2390 El Camino Real"
      - paragraph [ref=e62]: "Phone: +440 123456"
      - paragraph [ref=e63]: "Email: demo@blazemeter.com"
    - heading "PRODUCT STORE" [level=4] [ref=e67]:
      - img [ref=e68]
      - text: PRODUCT STORE
  - contentinfo [ref=e69]:
    - paragraph [ref=e70]: Copyright © Product Store
```

# Test source

```ts
  1  | // Tracing
  2  | /* 3 ways to create trace file(.zip):
  3  | ------------------------------
  4  | 1) using playwright.config.ts
  5  | 2) using command
  6  |              npx playwright test mytest.spec.ts --trace on
  7  | 3) code(programatically)
  8  |      context.tracing.start({screenshots:true,snapshots:true});
  9  |      //statements
  10 |       context.tracing.stop({path:'trace.zip'}); */
  11 | 
  12 | /* To view trace file ( 3 ways):
  13 | ---------------------------
  14 | 1) from html file--> click on trace.zip
  15 | 2) through command  - npx plawright show-trace trace.zip
  16 | 3) utility  -- > https://trace.playwright.dev/ ( drag and drop/upload trace.zip file) */
  17 | 
  18 | import { test, expect } from '@playwright/test';
  19 | 
  20 | test('tracing test', async ({ page, context }) => {
  21 |   context.tracing.start({ screenshots: true, snapshots: true });
  22 |   await page.goto('https://www.demoblaze.com/index.html');
> 23 |   await page.getByRole('link', { name: 'Log in' }).click();
     |                                                    ^ Error: locator.click: Test ended.
  24 |   await page.locator('#loginusername').fill('pavanol');
  25 |   await page.locator('#loginpassword').fill('test@123');
  26 |   await page.getByRole('button', { name: 'Log in' }).click();
  27 |   await expect(page.getByRole('link', { name: 'Log out' })).toBeVisible();
  28 |   await expect(page.locator('#nameofuser')).toContainText('Welcome pavanol');
  29 | 
  30 |   context.tracing.stop({ path: 'trace.zip' });
  31 | 
  32 | });
  33 | 
```