// This test verifies that a dropdown menu on a webpage does not contain duplicate options. 
// It navigates to a specified URL, locates the dropdown options, and checks for duplicates by 
// using a Set to track unique entries. The test then asserts that no duplicates are found and 
// logs the results.

import { test, expect, Locator } from '@playwright/test';

//Using Playwright Built-in Locators
test('Handle Dynamic Elements using Pw Locators', async ({ page }) => {

  await page.goto('https://testautomationpractice.blogspot.com/');
  
  // Loop to click the button 5 times
  for (let i = 1; i <= 5; i++) {
    // Locate button by role and dynamic name
    const button = page.getByRole('button', { name: /START|STOP/ });

    // Click the button
    await button.click();

    // Wait for 2 seconds
    // await page.waitForTimeout(2000);
  }
});


//Using CSS Locator
test('Handle Dynamic Elements using CSS locator', async ({ page }) => {
  // Navigate to the target page
  await page.goto('https://testautomationpractice.blogspot.com/');

  // Loop to click the button 5 times
  for (let i = 1; i <= 5; i++) {
    // Locate the button using a CSS attribute selector (name can be 'start' or 'stop')
    const button = page.locator('button[name="start"], button[name="stop"]');

    // Click the button
    await button.click();

    // Wait for 2 seconds
    // await page.waitForTimeout(2000);
  }
});

//Using XPath
/*
test('Handle Dynamic Elements using Xpath', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');
  
  // Loop to click the button 5 times
  for (let i = 1; i <= 5; i++) {
  
    // Locate the button with either 'STOP' or 'START' text
    let button:Locator = page.locator('//button[text()="STOP" or text()="START"]'); 
    // let button = await page.locator('//button[@name="start"]');
    //let button = await page.locator('//button[@name="start" or @name="stop"]');
    // let button = await page.locator('//button[contains(@name,"st")]');
    // let button = await page.locator('//button[starts-with(@name,"st")]');
    
    // Click the button
    await button.click();
    
    // Wait for 2 seconds
    await page.waitForTimeout(2000);
  }
});
*/