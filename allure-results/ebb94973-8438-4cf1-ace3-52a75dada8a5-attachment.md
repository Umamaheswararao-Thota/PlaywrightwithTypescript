# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: AnnotationsTags.spec.ts >> Mobile - Saucedemo test >> InValid Login user
- Location: tests\AnnotationsTags.spec.ts:38:3

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: locator('.error-button')
Expected substring: "Sorry, this user has been locked out."
Received string:    ""
Timeout: 5000ms

Call log:
  - Expect "toContainText" with timeout 5000ms
  - waiting for locator('.error-button')
    8 × locator resolved to <button class="error-button" data-test="error-button">…</button>
      - unexpected value ""

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e4]: Swag Labs
  - generic [ref=e5]:
    - generic [ref=e9]:
      - generic [ref=e10]:
        - textbox "Username" [ref=e11]: locked_out_user
        - img [ref=e12]
      - generic [ref=e14]:
        - textbox "Password" [ref=e15]: secret_sauce
        - img [ref=e16]
      - 'heading "Epic sadface: Sorry, this user has been locked out." [level=3] [ref=e19]':
        - button [ref=e20] [cursor=pointer]:
          - img [ref=e21]
        - text: "Epic sadface: Sorry, this user has been locked out."
      - button "Login" [ref=e23] [cursor=pointer]
    - generic [ref=e25]:
      - generic [ref=e26]:
        - heading "Accepted usernames are:" [level=4] [ref=e27]
        - text: standard_user
        - text: locked_out_user
        - text: problem_user
        - text: performance_glitch_user
        - text: error_user
        - text: visual_user
      - generic [ref=e28]:
        - heading "Password for all users:" [level=4] [ref=e29]
        - text: secret_sauce
```

# Test source

```ts
  1   | /* Annotations:
  2   | -----------------
  3   | only,skip,fail,fixme,slow,test.describe()
  4   | */
  5   | // test Annotations:
  6   | // test.describe -> used to group multiple test cases together in a logical block(container) 
  7   | // test.beforeEach -> Login page
  8   | // test.afterEach ->used after all actions done
  9   | // test.beforeAll -> run once before all your tests in a file
  10  | // test.afterAll -> run once after all your tests in a file
  11  | // test.only() -> run only this test
  12  | // test.skip() -> skip the test
  13  | // test.fail() -> expected to fail, if the test fails->test pass in report,if test passes->test fail
  14  | // test.slow() -> triples the default timeout duration for that test.
  15  | 
  16  | import { test, expect, devices } from '@playwright/test';
  17  | const iPhone = devices['iPhone 14 Pro'];
  18  | // Overrides the default configuration just for this test
  19  | // Apply test level
  20  | test.use({ ...iPhone });
  21  | 
  22  | test.describe('Mobile - Saucedemo test', () => {
  23  |   test('Valid Login user', async ({ page }) => {
  24  |     await page.goto('https://www.saucedemo.com/');
  25  |     await page.getByPlaceholder('Username').fill('standard_user');
  26  |     await page.getByPlaceholder('Password').fill('secret_sauce');
  27  |     // Click the login button
  28  |     await page.getByText('Login').click();
  29  |     // assertions 
  30  |     await expect(page).toHaveTitle(/Swag Labs/);
  31  |     // url part assertion
  32  |     await expect(page).toHaveURL(/inventory/);
  33  |     // product page assertion
  34  |     await expect(page.locator('.title')).toContainText('Products');
  35  | 
  36  |   });
  37  | 
  38  |   test('InValid Login user', async ({ page }) => {
  39  |     await page.goto('https://www.saucedemo.com/');
  40  |     await page.getByPlaceholder('Username').fill('locked_out_user');
  41  |     await page.getByPlaceholder('Password').fill('secret_sauce');
  42  |     // Click the login button
  43  |     await page.getByText('Login').click();
  44  |     // assertions
> 45  |     await expect(page.locator('.error-button')).toContainText('Sorry, this user has been locked out.');
      |                                                 ^ Error: expect(locator).toContainText(expected) failed
  46  |   });
  47  | 
  48  | });
  49  | 
  50  | // test.only - Runs only this test
  51  | test('test1', async ({ page }) => {
  52  |   await page.goto('https://www.google.com/');
  53  |   await expect(page).toHaveTitle('Google');
  54  | });
  55  | 
  56  | //skip - Skips the test unconditionally. The test will be marked as "skipped" in the report.
  57  | test.skip('test2', async ({ page }) => {
  58  |   await page.goto('https://www.google.com/');
  59  |   await expect(page).toHaveTitle('Google');
  60  | });
  61  | 
  62  | //skip -Skips the test conditionally based on the browser,if the browser is Firefox.
  63  | test('test3', async ({ page, browserName }) => {
  64  |   test.skip(browserName === 'firefox'); //skip this test if the browser is Firefox
  65  |   await page.goto('https://www.google.com/');
  66  |   await expect(page).toHaveTitle('Google');
  67  | });
  68  | 
  69  | //fail - The test is expected to fail. Pw will error if it actually passes. 
  70  | test.fail('test4', async ({ page }) => {
  71  |   await page.goto('https://www.google.com/');
  72  |   await expect(page).toHaveTitle('Google');
  73  | });
  74  | 
  75  | //fixme - The test is broken or incomplete and needs to be fixed.
  76  | test.fixme('test5', async ({ page }) => {
  77  |   await page.goto('https://www.google.com/');
  78  |   //No assertion
  79  | });
  80  | 
  81  | //slow - marks the test as slow and triples the test timeout.
  82  | test('test6', async ({ page }) => {
  83  |   test.slow();  // triple the default timeout (default : 30 secs, after tripling: 90 secs)
  84  |   await page.goto('https://www.google.com/');
  85  |   await expect(page).toHaveTitle('Google');
  86  | });
  87  | 
  88  | // test.describe() allows you to organize related tests together, making it easier to manage and 
  89  | // understand your test suite.
  90  | // In this example, we have two groups of tests: Group1 and Group2, each containing two tests
  91  | //  that simply log messages to the console.
  92  | 
  93  | // test.describe() - groups the methods
  94  | test.describe('Group1', async () => {
  95  |   test('Test1', async () => {
  96  |     console.log(" this is Test1 ......")
  97  |   });
  98  |   test('Test2', async () => {
  99  |     console.log(" this is Test2 ......")
  100 |   });
  101 | 
  102 | })
  103 | 
  104 | test.describe('Group2', async () => {
  105 |   test('Test3', async () => {
  106 |     console.log(" this is Test3 ......")
  107 |   });
  108 |   test('Test4', async () => {
  109 |     console.log(" this is Test4 ......")
  110 |   });
  111 | })
  112 | 
  113 | // Tags in Playwright
  114 | /*
  115 | 
  116 | 1. Run all smoke tests:
  117 |     npx playwright test tests/tagging.spec.ts --grep "@smoke" 
  118 | 
  119 | 2. Run all sanity tests:
  120 |     npx playwright test tests/tagging.spec.ts --grep "@sanity" 
  121 | 
  122 | 3. Run all regression tests:
  123 |     npx playwright test tests/tagging.spec.ts --grep "@regression"
  124 | 
  125 | 4. Run tests which are belongs to both sanity & regression
  126 | npx playwright test tests/tagging.spec.ts --grep "(?=.*@smoke)(?=.*@sanity)(?=.*@regression)"
  127 | 
  128 | (?=.*@smoke) - This is a positive lookahead that checks if the test has the @smoke tag.
  129 | (?=.*@sanity) - This is another positive lookahead that checks if the test has the @sanity tag.
  130 | (?=.*@regression) - This is a positive lookahead that checks if the test has the @regression tag.
  131 | 
  132 | (?=.*@smoke)
  133 | (?=.*@sanity)
  134 | (?=.*@regression)
  135 | 
  136 | (?=.*@smoke)(?=.*@sanity)
  137 | (?=.*@smoke)(?=.*@regression)
  138 | (?=.*@sanity)(?=.*@regression)
  139 | 
  140 | 5. Run tests belongs to either sanity or regression.
  141 |     npx playwright test tests/tagging.spec.ts --grep "@sanity|@regression"
  142 | 
  143 | 6. Run sanity tests which are not belongs to regression (special case)
  144 |     npx playwright test tests/tagging.spec.ts --grep "@sanity" --grep-invert "@regression"
  145 |     
```