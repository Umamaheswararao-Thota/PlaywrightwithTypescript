// Fixtures and the Page Object Model (POM):
// Fixtures in Playwright:
// --> resuable piece of your test test automation code.
// hooks class --> precondition/ post condition zzzz
// Fixtures --> DRY principle (Dont repeat yourself)
// Fixtures --> Browser Page - fresh browser tab/session
// Test data --> Any file path                           --> Hotel Room --> hotel(fixture)
// Page Object                                            --> Coffee Machine  -> Office
// pages.ts                                               --> Test fixture - setting up of browser objects
//                                                             are being take fixtures
                                                              
// currency.spec.ts --> creating the objects

// page
// Browser
// request
// BrowserName --> 'chromium', 'firefox'

// Fixtures : Built-in fixtures, Custom fixtures - DI - Dependency Injection

/* Fixtures and the Page Object Model (POM) in Playwright differ in purpose: 
POM organizes UI elements/methods into reusable page classes, 
while fixtures handle setup, instantiation, and teardown of those classes,
 injecting them directly into tests. 
 Fixtures simplify test code by removing repeated initialization, 
 while POM separates UI interactions from test logic for maintainability. */

 // Key Differences at a Glance:
/* Feature 	Page Object Model (POM)	Fixtures (Playwright)
Purpose	Structure/Organization (Classes)	Management/Injection (Setup & TearDown)
Focus	Defines elements and actions on a page	Handles browser context/page initialization
Usage	Manual instantiation: const login = new LoginPage(page)	Auto-instantiation: test('...', async ({ loginPage }) => { ... })
Result	Cleaner code, improved readability	Reduced boilerplate code, automatic cleanup
Maintenance	Lowers maintenance when UI changes	Makes test setup DRY (Don't Repeat Yourself) */

// How They Work Together:
/* Instead of manually creating page objects in every test file, you define them as custom fixtures. 
This makes the page object automatically available and initialized within your tests. */

// 1. POM Class:
/* class LoginPage {
  constructor(page) {
    this.page = page;
    this.username = page.locator('#user');
  }
}

// 2. Fixture Definition:
test.extend({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await use(loginPage); // Instantiates once, injects into test
  },
});

// 3. Usage in Test:
test('login test', async ({ loginPage }) => {
  // No need to create new LoginPage(page)
  await loginPage.username.fill('user');
});
 */

// 1. POM ensures that if the login locator changes, you only update the LoginPage class.
// 2. Fixtures ensure you don't have to rewrite new LoginPage(page) in 100 different test files. 

 // In summary, use POM to define your pages and Fixtures to deliver those pages to your tests. 

  // Page Object Model (POM) in Playwright:
  /*'Page Object Model (POM)' is a design pattern in test automation that helps in creating maintainable, 
 reusable, and readable test code by separating the test logic from the UI interactions.
 Each web page is represented as a class.
 The elements on the page are represented as variables.
 The actions on the elements (like click, fill, etc.) are written as methods. */
 
 /* Why Use POM in Playwright?
 Code reusability: Page functions can be reused across test files.
 Easy maintenance: If UI changes, only the corresponding page file needs an update.
 Better readability: Clear separation of test logic and page structure.
 Scalability: Ideal for large-scale projects with many test cases. */
 
 // src/pages/BasePage.ts
 import  { Page, Locator, expect } from '@playwright/test';
 
 export abstract class BasePage {
   protected page: Page;
 
   constructor(page: Page) { this.page = page; }
 
   async waitForPageLoad(urlPattern?: RegExp) {
     await this.page.waitForLoadState('networkidle');
     if (urlPattern) await expect(this.page).toHaveURL(urlPattern);
   }
 
   async safeClick(locator: Locator) {
     await locator.waitFor({ state: 'visible' });
     await locator.click();
   }
 
   async fillField(locator: Locator, value: string) {
     await locator.clear();
     await locator.fill(value);
   }
 
   async getText(locator: Locator): Promise<string> {
     await locator.waitFor({ state: 'visible' });
     return (await locator.textContent())?.trim() ?? '';
   }
 
   async isVisible(locator: Locator): Promise<boolean> {
     try {
       await locator.waitFor({ state: 'visible', timeout: 5000 });
       return true;
     } catch { return false; }
   }
 }
 
 /* Best Practices for TypeScript:
 1. Keep Assertions in Tests: Page objects should generally handle interactions, while assertions 
    remain in the test logic to keep objects general-purpose.
 2. Use Fixtures: Playwright allow you to define page objects as fixtures, which automatically 
    handles initialization and cleanup for every test.
 3. Atomic Actions: Each method in a page object should perform one logical task 
    (e.g., fillEmail vs loginAndVerifySettings) to remain modular.
 4. Type Safety: Leverage TypeScript's interfaces and types to ensure locators and method parameters 
     are correctly handled during development. 
  */
