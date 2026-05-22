// This file demonstrates how to validate the input value of an input box using Playwright.
// The test navigates to a webpage, locates an input box, retrieves its value, and asserts 
// that the value matches the expected text.
import { test, expect } from '@playwright/test'

 // Input Value
test('Input Value validation TestCase', async ({ page }) => {
  // Navigate to the Letcode page
  await page.goto('https://letcode.in/edit');
 
  // Input Box
  const inputBox = await page.locator('#join').inputValue();
  console.log(inputBox);

   // Input Box Value
   const inputValue = await expect(inputBox).toBe('I am good');
   console.log(inputValue);


});