// Importing necessary modules from Playwright and Allure libraries
import { test, expect } from '@playwright/test';
import * as allure from "allure-js-commons";

test("Basic Authentication Test", async ({ page }) => {
  // Metadata for the report
  await allure.description("This test verifies user login with valid credentials.");
  await allure.owner("QA Team");
  await allure.severity("critical");
  await allure.feature("Authentication");
  await allure.story("Valid Login");
  //await allure.tags("Smoke", "Auth");
  // await allure.issue("BUG-123", "https://example.com");

  await allure.step("Navigate to Login Page", async () => {
    await page.goto('https://www.saucedemo.com/');
  });

  await allure.step("Enter Credentials", async () => {
    // Username 
    await page.getByRole('textbox',{name:'Username'}).fill('standard_user');
    // Password
    await page.getByRole('textbox',{name:'Password'}).fill('secret_sauce');
    // Add parameters to the report
    await allure.parameter("Username", "standard_user"); // Parameters appear in report
    await allure.parameter("Password", "secret_sauce"); // Parameters appear in report
  });

  await allure.step("Submit Login", async () => {
    // Click the login button
    await page.getByText('Login').click();
  });

  await allure.step("Verify URL", async () => {
    // Assertion to verify successful login
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    await expect(page).toHaveTitle(/Swag Labs/);

  });

});

// Launching the demowebshop app before each test
test.beforeEach('launching app', async ({ page }) => {

    await page.goto("https://demowebshop.tricentis.com/")
})
 // Closing the app after each test
  test.afterEach('closing app', async ({ page }) => {
  await page.close();
});
// Test case to verify the logo is visible on the page
test('logotest', async ({ page }) => {
    await expect(page.locator("img[alt='Tricentis Demo Web Shop']")).toBeVisible();
});
// Test case to verify the title of the page
test('title test', async ({ page }) => {
    expect(await page.title()).toContain("Demo Web Shop");
});
// Test case to verify the search functionality
test('search test', async ({ page }) => {
    await page.locator('#small-searchterms').fill("laptop");  // fill the text in search box
    await page.locator("input[value='Search']").click();      // click on the button
    await expect.soft(page.locator('h2 a').nth(0)).toContainText("laptop", { ignoreCase: true });
 
});




