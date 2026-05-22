
// Playwright must topics
import { test, expect } from '@playwright/test'

// 1.Set up files:
// config file - playwright.config.ts - defines projects, base URL,timeouts, reporters, parallelism
// Run tests - npx playwright test
// UI Mode - npx playwright test --ui - interactive test explorer with tome-travel debugging
// Codegen - npx playwright codegen <url> - records uer actions and generate test cases

// 2.Test Structure:
// test(): Playwright Test provides a test function to declare tests and expect function to 
           // write assertions.
test('basic test', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  const name = await page.innerText('.navbar__title');
  expect(name).toBe('Playwright');
});
// test.describe():is a function used to group related tests into a single block or suite.
test.describe('Login Functionality', () => {
  // This hook runs only for tests inside this "Login Functionality" group
  test.beforeEach(async ({ page }) => {
    await page.goto('https://example.com');
  });
  test('should login with valid credentials', async ({ page }) => {
    // Test logic here
  });

  test('should show error for invalid password', async ({ page }) => {
    // Test logic here
  });
});

// '1. test.beforeAll()': Use for global setup tasks that are expensive or time-consuming, 
// such as launching a browser or setting up a test database.
// '2. test.afterAll()': Use for tasks that should run before every test, 
// like navigating to a specific page, resetting session data, or logging in as a user.
// '3. test.beforeEach()':Use for test-specific cleanup, such as clearing cookies, closing tabs,
// or resetting state changes made during the test.
// '4. test.afterEach()': Use for global teardown tasks, like closing browsers, 
// cleaning up server connections, or logging results after all tests have finished.

/*  beforeAll(async () => { await browserContext.launch();

});

beforeEach(async () => {

await page.goto(‘https://example.com’);

});

afterEach(async () => {

await page.reload();

});

afterAll(async () => {

await browserContext.close();

}); */

// test.only(): used to focus on specific tests, 
// ensuring that only those marked will run while all others are skipped
test('focus this test', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  await expect(page).toHaveTitle(/Playwright/);
});

test('this test will be skipped', async ({ page }) => {
  // ...
});


// test.skip(): you can skip tests unconditionally or based on specific runtime conditions using the

test.skip('this test will never run', async ({ page }) => {
  // Logic here will be ignored
});

// 3.Locators:
  // Quick Guide:
/* These are the recommended built-in locators.
page.getByRole() to locate by explicit and implicit accessibility attributes.
page.getByPlaceholder() to locate an input by placeholder.
page.getByLabel() to locate a form control by associated label's text.
page.getByAltText() to locate an element, usually image, by its text alternative.
page.getByText() to locate by text content.
page.getByTitle() to locate an element by its title attribute.
page.getByTestId() to locate an element based on its data-testid attribute (other attributes 
can be configured). */

// page.locator():
    // page.locator(): A generic method that accepts 'CSS selectors' or 'XPath'
     // const heading = page.locator('h1');
     // await page.getByRole('listitem').filter({ hasText: 'Product A' }).click();

// locator.filter(): method is called on an existing Locator object and takes an options object 
                     // as its argument.
/* const locator = page.getByRole('listitem');
const filteredLocator = locator.filter({ hasText: 'Status: Shipped' });
await expect(filteredLocator).toBeVisible(); */

// locator.nth():method is used to select a specific element from a list of matches based on its 
// position.

test('example of locator.nth', async ({ page }) => {
  await page.goto('https://example.com');

  // Select the first button (index 0)
  const firstButton = page.locator('button').nth(0);
  await firstButton.click();

  // Select the third list item (index 2)
  const thirdItem = page.locator('li').nth(2);
  await expect(thirdItem).toHaveText('Target Item');

  // Select the very last link on the page
  const lastLink = page.locator('a').nth(-1);
  await lastLink.hover();
});

// 4. Actions:
// click(): method. Playwright automatically performs actionability checks before clicking, 
// ensuring the element is visible, stable, enabled, and not obscured.
test('click example', async ({ page }) => {
  await page.goto('https://example.com');

  // Best practice: Locate by role and then click
  await page.getByRole('button', { name: 'Submit' }).click();

  // Or locate by text
  await page.getByText('Login').click();
});

// dblclick(): you perform a double-click action using the locator.dblclick() method
test('double click example', async ({ page }) => {
  await page.goto('https://example.com');

  // 1. Locate the element
  const button = page.getByRole('button', { name: 'Double-click me' });

  // 2. Perform the double-click
  await button.dblclick();

});

// fill():Directly sets the value of a field. It clears the existing content before entering the new
          //  text.
// Fill by label:
// await page.getByLabel('User Name').fill('myUsername');
// Fill by placeholder:
// await page.getByPlaceholder('name@example.com').fill('user@example.com');

// locator.pressSequentially(): Use this when you need to simulate a real user typing 
                                 // character-by-character
//  (e.g., to trigger specific keyup or keydown validations).
// Simulates real typing with an optional delay between keys:
// await page.locator('#search').pressSequentially('Playwright', { delay: 100 });

// type() - deprecated:
// press():In Playwright with TypeScript, "pressing" typically refers to keyboard interactions via
// locator.press() or page.keyboard.press()
// await page.locator('input').press('ArrowDown', { delay: 100 });
// Hold Control and press V:
/* await page.keyboard.down('Control');
await page.keyboard.press('V');
await page.keyboard.up('Control'); */

// hover():method is used to simulate a user moving their mouse over an element. 
// This is commonly used to trigger tooltips, dropdown menus, or CSS :hover states
test('hover example', async ({ page }) => {
  await page.goto('https://example.com');

  // Locate the element and hover
  const menu = page.getByRole('button', { name: 'Products' });
  await menu.hover();

  // Optionally verify a sub-menu appeared
  await expect(page.getByText('Software')).toBeVisible();
});

// selectOption():
// method to interact with HTML <select> elements. 
// This method can select one or multiple options by their value, label, or index.
//await page.getByLabel('Choose a color').selectOption('blue');
//await page.getByLabel('Choose a color').selectOption({ label: 'Blue' });
//await page.getByLabel('Choose a color').selectOption({ index: 2 });

// check()/uncheck()/Set Checked:
//Check: The locator.check() method ensures an element is checked. 
// If it is already checked, the method returns immediately.

//Uncheck: The locator.uncheck() method ensures an element is unchecked.
//Set Checked: The locator.setChecked(checked) method allows you to pass a boolean (true or false) 
// to set the state in a single call.

// Using check and uncheck:
/* await page.getByLabel('I agree to the terms').check();
await page.getByLabel('Subscribe to newsletter').uncheck(); */

// Using setChecked (shorthand for either state):
/* await page.getByRole('checkbox').setChecked(true);
await page.getByRole('checkbox').setChecked(false); */


// uploadFile():
/* file uploads are primarily handled using the 'setInputFiles' method for standard file inputs, 
or the 'page.waitForEvent('filechooser')' class for non-input elements.  */

/* import path from 'path';
test('upload a single file', async ({ page }) => {
  await page.goto('https://example.com/upload');

  // Select the file input and set the file path
  await page.locator('input[type="file"]').setInputFiles(path.join(__dirname, 'test-file.pdf'));
});

test('upload multiple files', async ({ page }) => {
  await page.locator('input[type="file"]').setInputFiles([
    path.join(__dirname, 'file1.txt'),
    path.join(__dirname, 'file2.txt')
  ]);
});

 */
// page.waitForEvent('filechooser')
/* test('upload using file chooser', async ({ page }) => {
await page.goto('https://example.com/upload');

// Start waiting for the file chooser before clicking the button
const fileChooserPromise = page.waitForEvent('filechooser');
await page.getByRole('button', { name: 'Upload' }).click();
 
const fileChooser = await fileChooserPromise;
await fileChooser.setFiles(path.join(__dirname, 'example.png'));
}); */


// dragTo(): method provides a high-level way to perform drag-and-drop operations by automating 
// a sequence of mouse events

// Define locators for source and target
/* const source = page.locator('#item-to-drag');
const target = page.locator('#drop-zone'); */

// Perform the drag and drop action
// await source.dragTo(target);

// 5. Assertions(expect):
// toBeVisible():  
// Basic visibility check
// await expect(page.getByText('Welcome')).toBeVisible();

// toBeHidden():
// Asserts the element is eventually hidden
// await expect(locator).toBeHidden(); 

// toBeEnabled()/toBeDisabled():
// This will wait for the button to be enabled
// await expect(submitButton).toBeEnabled();

// toHaveText():
// await expect(page.locator('.status')).toHaveText('Submitted');

// toHaveValue():
// await expect(page.locator('input[name="username"]')).toHaveValue('JohnDoe');
// Checks that the selected option in a dropdown has the value '8'
// await expect(page.locator('#month')).toHaveValue('8');

// toHaveURL():
// Exact string match
// await expect(page).toHaveURL('https://playwright.dev/');

// Regular expression match:
// await expect(page).toHaveURL(/.*checkout/);
// await expect(page).not.toHaveURL('https://example.com');

// toHaveTitle():
// await expect(page).toHaveTitle('documentation', { ignoreCase: true });
// await expect(page).toHaveTitle('Title', { timeout: 10000 });
// await expect(page).not.toHaveTitle('Error Page');

// toHaveCount():
// Ensures there are exactly 3 list items
// await expect(page.locator('ul > li')).toHaveCount(3);
// await expect(page.locator('.row')).toHaveCount(5, { timeout: 10000 });
// await expect.poll(() => page.locator('.row').count()).toBeGreaterThan(1);

// toHaveAttribute():
// Verifies the 'type' attribute of an input is exactly 'password'
// await expect(page.locator('input#password')).toHaveAttribute('type', 'password');
// Verifies the 'href' attribute contains the string 'docs'
// await expect(page.locator('a.get-started')).toHaveAttribute('href', /.*docs.*/);
// await expect(locator).toHaveAttribute('data-testid', /.*/);

// toHaveClass():
// Checks if the element has exactly these two classes
// await expect(locator).toHaveClass('btn active'); 

// Checks using an array (order matters)
// await expect(locator).toHaveClass(['btn', 'active']); 
// await expect(locator).not.toHaveClass('hidden');

// toHaveScreenshot():
// import { test, expect } from '@playwright/test';

/*  test('example page visual test', async ({ page }) => {
     await page.goto('https://playwright.dev');
      await expect(page).toHaveScreenshot();
}); */
/*    
     test('example element visual test', async ({ page }) => {
       await page.goto('https://playwright.dev');
        const logo = page.locator('.navbar__logo');
         await expect(logo).toHaveScreenshot('logo.png');
});
 */

// 6. Navigation & Page:
// page.goto():
// Navigates to the specified URL
// await page.goto('https://example.com');

// page.reload():
// Simple page reload
// await page.reload();

/*    await page.reload({ 
  waitUntil: 'networkidle', 
   timeout: 60000 
}); */
// await page.keyboard.press('F5');
// await page.evaluate(() => window.location.reload());

// page.goBack()/page.goForward()
test('navigate back in history', async ({ page }) => {
  await page.goto('https://example.com/page1');
  await page.goto('https://example.com/page2');

  // Navigate back to page1
  await page.goBack();
  // Go forward to page2 again
  await page.goForward();
  // Assert the URL is back to page2
  await expect(page).toHaveURL('https://example.com/page2');

});

/*   await page.goBack({
 timeout: 5000,
waitUntil: 'networkidle'
}); */

// page.waitForURL():
// await page.waitForURL('https://example.com');

// page.waitForLoadState():
// Wait for the full load event
// await page.waitForLoadState(); 

// Wait for the DOM to be ready
// await page.waitForLoadState('domcontentloaded');

// Wait with a custom timeout
// await page.waitForLoadState('load', { timeout: 15000 });

/* await Promise.all([
page.waitForLoadState('networkidle'), // Wait for network to settle
page.getByRole('button', { name: 'Submit' }).click(),
]);
*/

// page.waitForSelector():
// Wait for an element with ID 'login-button' to be visible:
// const loginButton = await page.waitForSelector('#login-button');
// await loginButton.click();

// Wait up to 5 seconds for a loader to disappear:
// await page.waitForSelector('.loading-spinner', { state: 'hidden', timeout: 5000 });

// page.evaluate():
// Get the current page title via document
// const title = await page.evaluate(() => document.title);
// Get the user agent
// const userAgent = await page.evaluate(() => navigator.userAgent);

// 7. Browser & Context:

// Chromium/firefox/Webkit:
// browser.newContext():
/*  import { chromium, Browser, BrowserContext, Page } from 'playwright';
(async () => {
const browser: Browser = await chromium.launch();
 
// 1. Create a new isolated context
const context: BrowserContext = await browser.newContext({
 viewport: { width: 1280, height: 720 },
 userAgent: 'MyCustomAgent'
});

// 2. Open a new page (tab) within that context
const page: Page = await context.newPage();
await page.goto('https://example.com');

// 3. Dispose context when finished
await context.close();
await browser.close();
})(); */

// context.newPage():
// 3. Open a second page (tab) in the same context
/* const secondPage: Page = await context.newPage();
   await secondPage.goto('https://playwright.dev'); */

// storageState:
// Example: auth.setup.ts
import { test as setup } from '@playwright/test';
setup('authenticate', async ({ page }) => {
  await page.goto('https://example.com/login');
  await page.getByLabel('User Name').fill('user');
  await page.getByLabel('Password').fill('password');
  await page.getByText('Log in').click();

  // Ensure login is complete before saving
  await page.waitForURL('https://example.com');
  // Save the state to a JSON file
  await page.context().storageState({ path:'.auth/user.json' });
});

// playwright.config.ts
import { defineConfig } from '@playwright/test';

export default defineConfig({
  use: {
    storageState: '.auth/user.json',
  },
});

// test.use
test.use({ storageState: '.auth/admin.json' });

test('admin dashboard test', async ({ page }) => {
  await page.goto('/admin'); // Starts already logged in as admin
});

// browser.newPage():
import { chromium, Browser, Page } from 'playwright';

(async () => {
  const browser: Browser = await chromium.launch();

  // Creates a new context and a page simultaneously
  const page: Page = await browser.newPage();

  await page.goto('https://example.com');
  await browser.close();
})();

// context.addCookies():
test('add cookies to context', async ({ context, page }) => {
  // Add cookies before navigating to the page
  await context.addCookies([
    {
      name: 'session-id',
      value: '12345abc',
      domain: 'example.com',
      path: '/',
      httpOnly: true,
      secure: true,
      sameSite: 'Lax'
    }
  ]);

  await page.goto('https://example.com');
});


// 8. Fixtures & Configuration:

// test.extend():
// fixtures.ts
/* import { test as base } from '@playwright/test';
import { LoginPage } from './login-page';

// 1. Define types
type MyFixtures = {
  loginPage: LoginPage;
}; */

// 2. Extend base test
/* export const test = base.extend<MyFixtures>({
  loginPage: async ({ page }, use) => {
    // Setup: Initialize the page object
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    // Pass the fixture to the test
    await use(loginPage);
    // Teardown: (Optional logic after use() if needed)
  },
});

export { expect } from '@playwright/test'; */
// example.spec.ts
/* import { test, expect } from './fixtures';
test('user can login', async ({ loginPage }) => {
  // loginPage is automatically provided by the fixture
  await loginPage.login('user', 'password');
  await expect(loginPage.dashboard).toBeVisible();

});
 */
// baseURL:
// playwright.config.ts
/* import { defineConfig } from '@playwright/test';
export default defineConfig({
  use: {
    baseURL: 'http://localhost:3000',
  },
});
 */

// use.trace:
// playwright.config.ts
/* import { defineConfig } from '@playwright/test';
export default defineConfig({
  use: {
    // Options: 'on', 'off', 'on-first-retry', 'retain-on-failure'
    trace: 'on-first-retry', 
    screenshots: true,
    snapshots: true,
  },
}); */

// use.screenshot:
// playwright.config.ts
/* import { defineConfig } from '@playwright/test';
export default defineConfig({
  use: {
    // Options: 'off', 'on', 'only-on-failure'
    screenshot: 'only-on-failure',
  },
}); */

// use.video:
/* import { defineConfig } from '@playwright/test';
export default defineConfig({
use: {
 // Record video for each test, but remove for successful runs
 video: 'retain-on-failure',
 // Optional: Specify video size (defaults to viewport size scaled to 800x800)
 // viewport: { width: 1280, height: 720 },
  },
}); */

// workers:
/*  import { defineConfig } from '@playwright/test';
export default defineConfig({
// Use half the available CPU cores by default
  workers: process.env.CI ? 1 : undefined, 
// Opt-in to run individual tests within files in parallel
  fullyParallel: true, 
}); */

/*  # Run with exactly 4 workers
 npx playwright test --workers=4

  # Run tests sequentially (single worker)
   npx playwright test --workers=1 */

// retries: 
/* In Playwright(TypeScript), retries are a built-in mechanism used to automatically re-run tests 
that fail, typically to mitigate "flaky" tests caused by environmental or timing issues. */

// playwright.config.ts:
/* import { defineConfig } from '@playwright/test';
  export default defineConfig({
  retries: 2, // Retries each failing test up to 2 times
}); */

test.describe('Flaky Feature', () => {
  // All tests in this block will get 3 retry attempts
  test.describe.configure({ retries: 3 });
  test('test that might fail', async ({ page }) => {
    // ... test logic
  });
});

// 9. Network & API:
// page.route():
/* page.route allows you to intercept and modify network requests for a specific page. 
You can use it to mock API responses, block resources, or modify request headers. */

// Common Use Cases:
/*   Mocking API Responses: Use route.fulfill to return custom data instead of making a real server 
  call. */

// await page.route('**/api/data', route => {
//route.fulfill({
/* status: 200,
contentType: 'application/json',
body: JSON.stringify({ data: 'mocked' })
});
});   */

/*  Blocking Requests: Prevent specific resources like images or stylesheets from loading to speed up tests using route.abort.
 typescript
*/
// await page.route(/(png|jpeg)$/, route => route.abort());

// Modifying Requests: Add or change headers before a request is sent using route.continue.

// await page.route('**/*', route => {
/*  const headers = { ...route.request().headers(), 'X-Custom-Header': 'value' };
 route.continue({ headers });
}); 
*/

// Key Methods:

/* route.fulfill(): Provides a custom response to the request.
   route.abort(): Immediately cancels the request.
   route.continue(): Continues the request, optionally with modifications.
   route.fallback(): Hands the request off to the next registered route handler.  */

// Important Considerations:
/* Scope: page.route only affects the specific page instance. To intercept requests across all 
         pages in a context, use browserContext.route. 
 Precedence: Routes are matched in the order they are defined. page.route takes precedence over 
             context-level routes if both match a request. 
 Caching: Enabling routing automatically disables the HTTP cache for matching requests. */

// page.unroute():
/* This method in Pw is used to remove network interception rules previously set up with page.route(). 
  This is essential for resetting network behavior within a test or between test steps. */
// 1. Set up a route (e.g., mocking an API)
// await page.route('**/api/data', route => route.fulfill({ status: 200, body: '{}' }));
// 2. Perform actions that use this mock...
// 3. Remove the route to restore original network behavior
// await page.unroute('**/api/data');

// request fixture:
/* In Playwright with TypeScript, the request fixture is a built-in tool used for API testing and 
 automation. It allows you to perform HTTP requests (GET, POST, etc.) without launching a browser,
  making execution faster */
test('verify user data via API', async ({ request }) => {
  // Use the built-in "request" fixture to make a GET request
  const response = await request.get('https://example.com');
  // Verify status and response content
  expect(response.ok()).toBeTruthy();
  const userData = await response.json();
  expect(userData.name).toBe('John Doe');
});

// page.waitForResponse():
   /* In Playwright with TypeScript, page.waitForResponse() is used to pause execution until a 
   specific network response is received. 
   It is highly useful for validating API calls triggered by UI actions like button clicks. */
   //const [response] = await Promise.all([
    // page.waitForResponse(res => res.url().includes('/api/data') && res.status() === 200),
    // page.getByText('Submit').click(),
//]);

// page.waitForRequest():
  /* In Playwright with TypeScript, page.waitForRequest() pauses execution until a network request 
  is initiated that matches a specific URL pattern or condition. */
  // Using a URL string or Glob pattern
  // const requestPromise = page.waitForRequest('**/api/v1/login');

// Using a predicate function for complex logic
/* const requestPromise = page.waitForRequest(request => 
  request.url().includes('/search') && request.method() === 'POST'
); */






































