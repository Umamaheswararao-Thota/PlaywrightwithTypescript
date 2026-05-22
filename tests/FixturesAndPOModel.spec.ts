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