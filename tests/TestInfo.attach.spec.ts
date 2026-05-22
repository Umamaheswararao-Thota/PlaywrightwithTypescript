
// The testInfo.attach():
//  Method in Playwright is used to add custom attachments(like logs,screenshots,JSON data)
//  to your test reports.
// How to Use testInfo.attach():
// The testInfo object is automatically provided as the second argument in your test function.

import { test, expect } from '@playwright/test';

test('example with attachments', async ({ page }, testInfo) => {
  await page.goto('https://example.com');
  // 1. Attach a simple text string
  await testInfo.attach('my-log', {
    body: 'Some important log information',
    contentType: 'text/plain'
  });

  // 2. Attach JSON data
  const data = { status: 'success', id: 123 };
  await testInfo.attach('api-response', {
    body: JSON.stringify(data, null, 2),
    contentType: 'application/json'
  });

  // 3. Attach a file from a local path
  await testInfo.attach('downloaded-file', {
    path: './downloads/report.pdf',
    contentType: 'application/pdf'
  });
});

/* Key Parameters:
Parameter Type    Description
name      string  The display name for the attachment in the report.
body      string | Buffer  The content to attach. Mutually exclusive with path.
path      string  Path to a file on your disk. Playwright will copy this file to the report folder.
contentType string  (Optional) The MIME type (e.g., image/png, application/json). 
                     If omitted, it's inferred from the file extension. */

// TestInfo :testInfo is a built-in object that provides metadata and utilities for 
// the currently running test. 
// It is automatically available as the second argument in test functions and hooks.

/* TestInfo contains information about currently running test. 
It is available to test functions, 
test.beforeEach(), test.afterEach(), 
test.beforeAll() and test.afterAll() hooks, 
and test-scoped fixtures. 
TestInfo provides utilities to control test execution: attach files, 
update test timeout, determine which test is currently running and whether it was retried, etc. */

test('basic test', async ({ page }, testInfo) => {
  expect(testInfo.title).toBe('basic test');
  //await page.screenshot(testInfo.outputPath('screenshot.png'));
});

// Key Uses of testInfo:
/* Attaching Files and Screenshots: Use testInfo.attach() to add images,JSON responses, 
                                or logs directly to the Playwright Test Report.
Accessing Metadata: Retrieve test details such as testInfo.title, testInfo.status, 
                     and the retry count via testInfo.retry.
Controlling Execution: Dynamically update timeouts using testInfo.setTimeout() or 
                       check for specific conditions like testInfo.expectedStatus.
Worker Information: Use testInfo.workerIndex to differentiate between parallel workers, 
                     which is useful for isolating test data or database users.
*/

test('example test with testInfo', async ({ page }, testInfo) => {
  // Access metadata
  console.log(`Running test: ${testInfo.title}`);
  await page.goto('https://playwright.dev/');
  // Attach a screenshot to the report
  const screenshot = await page.screenshot();
  await testInfo.attach('Final Screenshot', {
    body: screenshot,
    contentType: 'image/png',
  });
  // Access worker information for parallel execution
  console.log(`Worker Index: ${testInfo.workerIndex}`);
});

// Availability:
// The testInfo object can be accessed in:
/* Test functions: test('name', async ({ page }, testInfo) => { ... }).
Hooks: test.beforeEach, test.afterEach, test.beforeAll, and test.afterAll.
Fixtures: Custom test-scoped fixtures can also receive testInfo to perform setup/teardown 
based on test metadata.
*/








