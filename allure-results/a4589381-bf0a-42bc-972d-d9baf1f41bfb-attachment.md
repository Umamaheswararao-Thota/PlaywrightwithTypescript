# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Allure_Report.spec.ts >> Basic Authentication Test
- Location: tests\Allure_Report.spec.ts:5:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.fill: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('#username')

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e4]: Swag Labs
  - generic [ref=e5]:
    - generic [ref=e9]:
      - textbox "Username" [ref=e11]
      - textbox "Password" [ref=e13]
      - button "Login" [ref=e15] [cursor=pointer]
    - generic [ref=e17]:
      - generic [ref=e18]:
        - heading "Accepted usernames are:" [level=4] [ref=e19]
        - text: standard_user
        - text: locked_out_user
        - text: problem_user
        - text: performance_glitch_user
        - text: error_user
        - text: visual_user
      - generic [ref=e20]:
        - heading "Password for all users:" [level=4] [ref=e21]
        - text: secret_sauce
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
> 20 |     await page.fill('#username', 'standard_user');
     |                ^ Error: page.fill: Test timeout of 30000ms exceeded.
  21 |     await page.fill('#password', 'secret_sauce');
  22 |     await allure.parameter("Username", "standard_user"); // Parameters appear in report
  23 |   });
  24 | 
  25 |   await allure.step("Submit Login", async () => {
  26 |     await page.click('#login-button');
  27 |   });
  28 | 
  29 |   await allure.step("Verify URL", async () => {
  30 |     await expect(page).toHaveURL('https://www.saucedemo.com/');
  31 |   });
  32 |   
  33 | });
  34 | 
  35 | 
  36 | 
  37 | 
  38 | 
```