// This file demonstrates how to use storage state for authentication in Playwright tests.
// The test navigates to the SauceDemo login page, fills in the username and password, clicks the
//  login button, 
// and then saves the storage state to a JSON file.allows you to reuse the authenticated state in 
// subsequent tests by loading the storage state from the JSON file in the Playwright configuration.
import { test, expect } from '@playwright/test'

test('Storagestate auth login TestCase', async ({ page }) => {
  // Navigate to the SauceDemo login page
  await page.goto('https://www.saucedemo.com/');
  //Assertions
  // await expect(page).toHaveTitle(/Swag Labs/);
  // Fill in the username and password fields using locators
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  // Click the login button
  await page.getByText('Login', { exact: true }).click();
 
  // Save Storage state
  // it will create 'authentication.json' file in test-data folder
  await page.context().storageState({ path: 'test-data/authentication.json' });
  
  // In 'playwright.config.ts' add 
   use:{
         storageState:'test-data/authentication.json'
    } 
  
});