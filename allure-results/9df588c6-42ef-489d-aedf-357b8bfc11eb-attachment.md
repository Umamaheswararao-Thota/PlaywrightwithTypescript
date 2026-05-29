# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Hooks.spec.ts >> @RegressionTest Account Management Suite >> Verify secure area content
- Location: tests\Hooks.spec.ts:143:3

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: locator('.example')
Timeout: 5000ms
- Expected substring  -  1
+ Received string     + 19

- Welcome to the Secure Area
+
+   Login Page
+   This is where you can log into the secure area. Enter tomsmith for the username and SuperSecretPassword! for the password. If the information is wrong you should see error messages.
+   
+      
+       
+         Username
+         
+       
+     
+     
+       
+         Password
+         
+       
+     
+        Login
+   
+

Call log:
  - Expect "toContainText" with timeout 5000ms
  - waiting for locator('.example')
    8 × locator resolved to <div class="example">…</div>
      - unexpected value "
  Login Page
  This is where you can log into the secure area. Enter tomsmith for the username and SuperSecretPassword! for the password. If the information is wrong you should see error messages.
  
     
      
        Username
        
      
    
    
      
        Password
        
      
    
       Login
  
"

```

# Test source

```ts
  45  | 
  46  | test.describe('mygroup', async () => {
  47  |     test('Find NoOf products', async () => {
  48  |         const products = page.locator('#tbodyid .hrefch');
  49  |         const count = await products.count();
  50  |         console.log('Number of products:', count);
  51  |         await expect(products).toHaveCount(9);
  52  |     });
  53  | 
  54  |     test('Add Product to cart', async () => {
  55  |         await page.locator("text='Samsung galaxy s6'").click();
  56  | 
  57  |         // Handle alert before the click
  58  |         page.on('dialog', async (dialog) => {
  59  |             expect(dialog.message()).toContain('Product added');
  60  |             await dialog.accept();
  61  |         });
  62  | 
  63  |         await page.locator('.btn.btn-success.btn-lg').click();
  64  |     });
  65  | 
  66  | })
  67  | 
  68  | //  how to use hooks (beforeAll, afterAll, beforeEach, afterEach) in Playwright test suites.
  69  | // Hooks allow you to set up preconditions and postconditions for your tests, such as initializing 
  70  | // test data,cleaning up after tests, or performing actions before/after each test or suite.
  71  | // example, we have two test suites: "Login & Secure Area Suite" and "Account Management Suite",
  72  | // each with its own hooks to manage setup and teardown processes.
  73  | 
  74  | // import { test, expect } from '@playwright/test';
  75  | // ---- Global Hooks (apply to all suites in this file) ----
  76  | test.beforeAll(async () => {
  77  |   console.log('🌍 Global beforeAll: setting up test data or environment...');
  78  | });
  79  | 
  80  | test.afterAll(async () => {
  81  |   console.log('🧹 Global afterAll: cleaning up global stuff after all suites are done.');
  82  | });
  83  | 
  84  | test.beforeEach(async ({ page }) => {
  85  |   console.log('🔄 Global beforeEach: runs before every test across all suites');
  86  | });
  87  | 
  88  | test.afterEach(async ({ page }) => {
  89  |   console.log('✅ Global afterEach: runs after every test across all suites');
  90  | });
  91  | 
  92  | // ---- Suite 1: Login & Secure Area ----
  93  | test.describe('@smoke Login & Secure Area Suite', () => {
  94  |   test.beforeAll(async () => {
  95  |     console.log('👉 Login suite setup — maybe launch a mock server or prepare login data');
  96  |   });
  97  | 
  98  |   test.afterAll(async () => {
  99  |     console.log('👈 Login suite teardown — cleanup login stuff');
  100 |   });
  101 | 
  102 |   test.beforeEach(async ({ page }) => {
  103 |     console.log('➡️ Navigating to login page');
  104 |     await page.goto('https://the-internet.herokuapp.com/login');
  105 |   });
  106 | 
  107 |   test.afterEach(async ({ page }) => {
  108 |     console.log('↩️ Checking if logout button exists...');
  109 |     if (await page.isVisible('a.button')) {
  110 |       await page.click('a.button');
  111 |       console.log('🚪 Logged out successfully');
  112 |     }
  113 |   });
  114 | 
  115 |   test('Successful login shows secure area', async ({ page }) => {
  116 |     await page.fill('input#username', 'tomsmith');
  117 |     await page.fill('input#password', 'SuperSecretPassword!');
  118 |     await page.click('button[type="submit"]');
  119 |     await expect(page.locator('h2')).toHaveText('Secure Area');
  120 |   });
  121 | 
  122 |   test('Invalid login shows error message', async ({ page }) => {
  123 |     await page.fill('input#username', 'tomsmith');
  124 |     await page.fill('input#password', 'wrongpassword');
  125 |     await page.click('button[type="submit"]');
  126 |     await expect(page.locator('#flash')).toContainText('Your password is invalid!');
  127 |   });
  128 | });
  129 | 
  130 | // ---- Suite 2: Account Management ----
  131 | test.describe('@RegressionTest Account Management Suite', () => {
  132 |   test.beforeEach(async ({ page }) => {
  133 |     console.log('➡️ Going to account page (assuming already logged in)');
  134 |     await page.goto('https://the-internet.herokuapp.com/secure');
  135 |   });
  136 | 
  137 |   test('Change user name (mock demo)', async ({ page }) => {
  138 |     console.log('✏️ Changing username (demo element)');
  139 |     // just a pretend action, since this demo site doesn’t have account editing
  140 |     await expect(page.locator('h2')).toHaveText('Secure Area');
  141 |   });
  142 | 
  143 |   test('Verify secure area content', async ({ page }) => {
  144 |     console.log('🔍 Verifying secure page content');
> 145 |     await expect(page.locator('.example')).toContainText('Welcome to the Secure Area');
      |                                            ^ Error: expect(locator).toContainText(expected) failed
  146 |   });
  147 | });
  148 | 
  149 | 
  150 | 
```