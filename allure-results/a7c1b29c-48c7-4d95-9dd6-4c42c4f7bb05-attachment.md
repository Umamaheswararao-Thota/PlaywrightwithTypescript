# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: TestInfo.attach.spec.ts >> example with attachments
- Location: tests\TestInfo.attach.spec.ts:10:1

# Error details

```
Error: ENOENT: no such file or directory, copyfile 'C:\PlayWrightAutomation\Playwright_FBM\downloads\report.pdf' -> 'C:\PlayWrightAutomation\Playwright_FBM\test-results\TestInfo.attach-example-with-attachments-chromium\attachments\downloaded-file-078e5f942c31d7629d1472de3148d484c12a2f6b.pdf'
```

# Page snapshot

```yaml
- generic [ref=e2]:
  - heading "Example Domain" [level=1] [ref=e3]
  - paragraph [ref=e4]: This domain is for use in documentation examples without needing permission. Avoid use in operations.
  - paragraph [ref=e5]:
    - link "Learn more" [ref=e6] [cursor=pointer]:
      - /url: https://iana.org/domains/example
```

# Test source

```ts
  1  | 
  2  | // The testInfo.attach():
  3  | //  Method in Playwright is used to add custom attachments(like logs,screenshots,JSON data)
  4  | //  to your test reports.
  5  | // How to Use testInfo.attach():
  6  | // The testInfo object is automatically provided as the second argument in your test function.
  7  | 
  8  | import { test, expect } from '@playwright/test';
  9  | 
  10 | test('example with attachments', async ({ page }, testInfo) => {
  11 |   await page.goto('https://example.com');
  12 |   // 1. Attach a simple text string
  13 |   await testInfo.attach('my-log', {
  14 |     body: 'Some important log information',
  15 |     contentType: 'text/plain'
  16 |   });
  17 | 
  18 |   // 2. Attach JSON data
  19 |   const data = { status: 'success', id: 123 };
  20 |   await testInfo.attach('api-response', {
  21 |     body: JSON.stringify(data, null, 2),
  22 |     contentType: 'application/json'
  23 |   });
  24 | 
  25 |   // 3. Attach a file from a local path
> 26 |   await testInfo.attach('downloaded-file', {
     |   ^ Error: ENOENT: no such file or directory, copyfile 'C:\PlayWrightAutomation\Playwright_FBM\downloads\report.pdf' -> 'C:\PlayWrightAutomation\Playwright_FBM\test-results\TestInfo.attach-example-with-attachments-chromium\attachments\downloaded-file-078e5f942c31d7629d1472de3148d484c12a2f6b.pdf'
  27 |     path: './downloads/report.pdf',
  28 |     contentType: 'application/pdf'
  29 |   });
  30 | });
  31 | 
  32 | /* Key Parameters:
  33 | Parameter Type    Description
  34 | name      string  The display name for the attachment in the report.
  35 | body      string | Buffer  The content to attach. Mutually exclusive with path.
  36 | path      string  Path to a file on your disk. Playwright will copy this file to the report folder.
  37 | contentType string  (Optional) The MIME type (e.g., image/png, application/json). 
  38 |                      If omitted, it's inferred from the file extension. */
  39 | 
  40 | // TestInfo :testInfo is a built-in object that provides metadata and utilities for 
  41 | // the currently running test. 
  42 | // It is automatically available as the second argument in test functions and hooks.
  43 | 
  44 | /* TestInfo contains information about currently running test. 
  45 | It is available to test functions, 
  46 | test.beforeEach(), test.afterEach(), 
  47 | test.beforeAll() and test.afterAll() hooks, 
  48 | and test-scoped fixtures. 
  49 | TestInfo provides utilities to control test execution: attach files, 
  50 | update test timeout, determine which test is currently running and whether it was retried, etc. */
  51 | 
  52 | test('basic test', async ({ page }, testInfo) => {
  53 |   expect(testInfo.title).toBe('basic test');
  54 |   //await page.screenshot(testInfo.outputPath('screenshot.png'));
  55 | });
  56 | 
  57 | // Key Uses of testInfo:
  58 | /* Attaching Files and Screenshots: Use testInfo.attach() to add images,JSON responses, 
  59 |                                 or logs directly to the Playwright Test Report.
  60 | Accessing Metadata: Retrieve test details such as testInfo.title, testInfo.status, 
  61 |                      and the retry count via testInfo.retry.
  62 | Controlling Execution: Dynamically update timeouts using testInfo.setTimeout() or 
  63 |                        check for specific conditions like testInfo.expectedStatus.
  64 | Worker Information: Use testInfo.workerIndex to differentiate between parallel workers, 
  65 |                      which is useful for isolating test data or database users.
  66 | */
  67 | 
  68 | test('example test with testInfo', async ({ page }, testInfo) => {
  69 |   // Access metadata
  70 |   console.log(`Running test: ${testInfo.title}`);
  71 |   await page.goto('https://playwright.dev/');
  72 |   // Attach a screenshot to the report
  73 |   const screenshot = await page.screenshot();
  74 |   await testInfo.attach('Final Screenshot', {
  75 |     body: screenshot,
  76 |     contentType: 'image/png',
  77 |   });
  78 |   // Access worker information for parallel execution
  79 |   console.log(`Worker Index: ${testInfo.workerIndex}`);
  80 | });
  81 | 
  82 | // Availability:
  83 | // The testInfo object can be accessed in:
  84 | /* Test functions: test('name', async ({ page }, testInfo) => { ... }).
  85 | Hooks: test.beforeEach, test.afterEach, test.beforeAll, and test.afterAll.
  86 | Fixtures: Custom test-scoped fixtures can also receive testInfo to perform setup/teardown 
  87 | based on test metadata.
  88 | */
  89 | 
  90 | 
  91 | 
  92 | 
  93 | 
  94 | 
  95 | 
  96 | 
  97 | 
```