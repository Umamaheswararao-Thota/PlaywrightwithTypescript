# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: APi_expectPoll.spec.ts >> wait for lazy loaded items
- Location: tests\APi_expectPoll.spec.ts:52:1

# Error details

```
Error: expect(received).toBeGreaterThan(expected)

Expected: > 0
Received:   0

Call Log:
- Timeout 10000ms exceeded while waiting on the predicate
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
  2  |  /* 'expect.poll' is a Playwright assertion method used to convert synchronous checks into asynchronous 
  3  | polling ones.It repeatedly executes a function until it returns a value that satisfies the 
  4  | assertion or hits a timeout.  */
  5  | 
  6  | /* Core Usage:
  7  | Syntax: await expect.poll(callback, options).matcher(expectedValue)
  8  | Default Timeout: 5,000ms (5 seconds).
  9  | Use Case: Best for verifying data that updates over time without reloading the page, such as
  10 |  API responses, background job statuses, or non-DOM values.  */
  11 | 
  12 | /* Configuration Options:
  13 | You can pass an options object to customize the polling behavior:
  14 | message: A custom error message displayed if the assertion fails.
  15 | timeout: The total time to poll in milliseconds. Set to 0 to disable the timeout.
  16 | intervals: An array of polling intervals(in ms)to wait between attempts (e.g.,[1000, 2000, 5000]). */ 
  17 | 
  18 | // TypeScript Example:
  19 | // This example polls an API until a background job status reaches "Completed":
  20 | import { test, expect } from '@playwright/test';
  21 | test('Verify background job completion', async ({ page }) => {
  22 |   await expect.poll(async () => {
  23 |     // 1. Fetch data from an API or external source
  24 |     const response = await page.request.get('/api/job/123');
  25 |     const data = await response.json();
  26 |     // 2. Return the value to be checked
  27 |     return data.status;
  28 |   }, {
  29 |     // 3. Optional configuration
  30 |     message: 'Job status should eventually be Completed',
  31 |     timeout: 15_000,
  32 |     intervals: [1000, 2000, 5000],
  33 |   }).toBe('Completed'); // 4. Matcher to satisfy
  34 | });
  35 | 
  36 | // DOM Polling Example: This example polls a DOM element's text content until it matches "Complete":
  37 | test('poll for specific UI status text', async ({ page }) => {
  38 |   await expect.poll(async () => {
  39 |     // Extract the text you want to check
  40 |     return await page.locator('.status-label').innerText();
  41 |   }).toBe('Complete'); // Retries until the text matches 'Complete'
  42 | });
  43 | 
  44 | //Key Differences from expect.toPass and expect.poll:
  45 | // While both retry logic, they serve different purposes: 
  46 |  //'expect.poll': Specifically designed to poll a function that returns a value and matches that 
  47 |  // single value against a matcher.
  48 | 
  49 |  // 'expect.toPass': Retries an entire block of code (containing multiple actions or assertions) until 
  50 |  //  it passes without throwing any errors.
  51 |  // import { test, expect } from '@playwright/test';
  52 | test('wait for lazy loaded items', async ({ page }) => {
  53 |   await page.goto('https://example.com');
  54 |   // Initial check might fail if items haven't loaded yet
  55 |   await expect(async () => {
  56 |     const listCount = await page.locator('.list-item').count();
  57 |     expect(listCount).toBeGreaterThan(0);
> 58 |   }).toPass({
     |      ^ Error: expect(received).toBeGreaterThan(expected)
  59 |     timeout: 10_000, // Retry for up to 10 seconds
  60 |     intervals: [500, 1000, 2000], // Custom retry intervals
  61 |   });
  62 | });
  63 | 
  64 | // API Polling Example: use toPass() to poll an API endpoint until it returns a specific 
  65 |   // status or value
  66 |   test('poll API until status is 200', async ({ request }) => {
  67 |   await expect(async () => {
  68 |     const response = await request.get('https://example.com');
  69 |     // If this throws, the block will be retried
  70 |     expect(response.status()).toBe(200);
  71 |   }).toPass({
  72 |     timeout: 30_000, // 30 second total timeout
  73 |   });
  74 | });
```