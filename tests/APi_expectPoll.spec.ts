
 /* 'expect.poll' is a Playwright assertion method used to convert synchronous checks into asynchronous 
polling ones.It repeatedly executes a function until it returns a value that satisfies the 
assertion or hits a timeout.  */

/* Core Usage:
Syntax: await expect.poll(callback, options).matcher(expectedValue)
Default Timeout: 5,000ms (5 seconds).
Use Case: Best for verifying data that updates over time without reloading the page, such as
 API responses, background job statuses, or non-DOM values.  */

/* Configuration Options:
You can pass an options object to customize the polling behavior:
message: A custom error message displayed if the assertion fails.
timeout: The total time to poll in milliseconds. Set to 0 to disable the timeout.
intervals: An array of polling intervals(in ms)to wait between attempts (e.g.,[1000, 2000, 5000]). */ 

// TypeScript Example:
// This example polls an API until a background job status reaches "Completed":
import { test, expect } from '@playwright/test';
test('Verify background job completion', async ({ page }) => {
  await expect.poll(async () => {
    // 1. Fetch data from an API or external source
    const response = await page.request.get('/api/job/123');
    const data = await response.json();
    // 2. Return the value to be checked
    return data.status;
  }, {
    // 3. Optional configuration
    message: 'Job status should eventually be Completed',
    timeout: 15_000,
    intervals: [1000, 2000, 5000],
  }).toBe('Completed'); // 4. Matcher to satisfy
});

// DOM Polling Example: This example polls a DOM element's text content until it matches "Complete":
test('poll for specific UI status text', async ({ page }) => {
  await expect.poll(async () => {
    // Extract the text you want to check
    return await page.locator('.status-label').innerText();
  }).toBe('Complete'); // Retries until the text matches 'Complete'
});

//Key Differences from expect.toPass and expect.poll:
// While both retry logic, they serve different purposes: 
 //'expect.poll': Specifically designed to poll a function that returns a value and matches that 
 // single value against a matcher.

 // 'expect.toPass': Retries an entire block of code (containing multiple actions or assertions) until 
 //  it passes without throwing any errors.
 // import { test, expect } from '@playwright/test';
test('wait for lazy loaded items', async ({ page }) => {
  await page.goto('https://example.com');
  // Initial check might fail if items haven't loaded yet
  await expect(async () => {
    const listCount = await page.locator('.list-item').count();
    expect(listCount).toBeGreaterThan(0);
  }).toPass({
    timeout: 10_000, // Retry for up to 10 seconds
    intervals: [500, 1000, 2000], // Custom retry intervals
  });
});

// API Polling Example: use toPass() to poll an API endpoint until it returns a specific 
  // status or value
  test('poll API until status is 200', async ({ request }) => {
  await expect(async () => {
    const response = await request.get('https://example.com');
    // If this throws, the block will be retried
    expect(response.status()).toBe(200);
  }).toPass({
    timeout: 30_000, // 30 second total timeout
  });
});