// This file demonstrates how to handle a link that opens a new tab using Playwright.
// The test navigates to a webpage, clicks on a link that opens a new tab, and then verifies 
// the content of the new tab. It uses Promise.all to wait for the new page event while 
// performing the click action, ensuring that the test is reliable and does not miss the new tab.

import { test, expect,chromium } from '@playwright/test';

test('should handle a link that opens a new tab', async ({ page, context }) => {
  // Step 1: Navigate to the demo site
  await page.goto('https://the-internet.herokuapp.com/windows');

  // Step 2: Use Promise.all to handle the new tab
  // This is the most reliable method. It starts listening for the new page event
  // at the same time as the action that triggers it.
  const [newPage] = await Promise.all([
    context.waitForEvent('page'),
    page.getByRole('link', { name: 'Click Here' }).click()
  ]);

  // Step 3: Wait for the new page to load
  await newPage.waitForLoadState();

  // Step 4: Verify the new page content
  // We'll check for a heading that confirms we are on the new page.
  await expect(newPage.getByRole('heading', { name: 'New Window' })).toBeVisible();

});


test("handle tabs", async () => {

    const browser = await chromium.launch();  // Create browser
    const context = await browser.newContext();  // create context

    // creating 1 page
    const parentPage = await context.newPage();
    await parentPage.goto("https://testautomationpractice.blogspot.com/")

    // 2 statements should go parallely
    //context.waitForEvent('page'); // pending, fulfilled, rejected
    // parentPage.locator("button:has-text('New Tab')").click(); // opens new tab/new page
    const [childPage] = await Promise.all([context.waitForEvent('page'), 
        parentPage.locator("button:has-text('New Tab')").click()]);

    //Appraoch 1: switch between pages and get titles ( using context)
    const pages = context.pages();  // returns an array
    console.log("Number of pages created:", pages.length)

    //console.log("Title of the Parent page:", await pages[0].title());
    // console.log("Title of the Child page:", await pages[1].title());

    //Appraoch 2: alternate
    console.log("Title of the Parent page:", await parentPage.title());
    console.log("Title of the Child page:", await childPage.title());

})
