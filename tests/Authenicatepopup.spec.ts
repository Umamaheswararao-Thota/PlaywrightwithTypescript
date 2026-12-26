// This test demonstrates how to handle authentication popups in Playwright.
// There are two common approaches to handle authentication popups:
// 1) Pass the credentials directly in the URL (http://username:password@url)
// 2) Use browser context to set HTTP credentials for all requests.

import { test, expect, Page } from "@playwright/test";

// Handle Pop-ups in Playwright
test("handle Popups", async ({ browser }) => {

    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://testautomationpractice.blogspot.com/")

    //Multple popups
    //page.waitForEvent('popup');
    //await page.locator("#PopUp").click();

    await Promise.all([page.waitForEvent('popup'),await page.locator("#PopUp").click()]);
    const allPopupWindows = context.pages(); // Returns array of pages
    console.log("Number of pages/windows:", allPopupWindows.length); //3

     // console.log(allPopupWindows[0].url()); // returns url of main page/parent
    // console.log(allPopupWindows[1].url()) //https://www.selenium.dev/
    // console.log(allPopupWindows[2].url()) //https://playwright.dev/ 

    // Perform actions on the popup windows
    for (const pw of allPopupWindows) {
        const title = await pw.title();
        if (title.includes('Playwright')) {
            await pw.locator('.getStarted_Sjon').click();
            // await page.waitForTimeout(5000);
            //Perform any other actions....
            await pw.close(); // This will close playwrigt popup window

        }

    }

    // await page.waitForTimeout(5000);

});

// Test to handle authenticated popups using credentials in URL
test("authenticated popup", async ({ browser }) => {

  const context = await browser.newContext({httpCredentials:{username:'admin',password:'admin'}});
  const page = await context.newPage();

  // https://the-internet.herokuapp.com/basic_auth'
  // http://username:password@the-internet.herokuapp.com/basic_auth

  // Approach 1: directly pass login along with url
  //await page.goto('https://the-internet.herokuapp.com/basic_auth');
  /*await page.goto('http://admin:admin@the-internet.herokuapp.com/basic_auth');

  await page.waitForLoadState(); // wait for page loaded completely
  await expect(page.locator('text=Congratulations')).toBeVisible();
  await page.waitForTimeout(5000);
*/

  // Approach 2: pass the login along with browser context
  await page.goto('https://the-internet.herokuapp.com/basic_auth');
  await page.waitForLoadState(); // wait for page loaded completely
  await expect(page.locator('text=Congratulations')).toBeVisible();
  await page.waitForTimeout(5000);


});