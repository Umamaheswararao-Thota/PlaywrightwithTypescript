// This file demonstrates how to use different reporters in Playwright tests. 
// It includes three tests: one to check the visibility of a logo, another to verify the page title, 
// and a third to test the search functionality. 
// The tests are designed to generate reports in various formats (list, HTML, JSON) as configured in 
// the Playwright configuration file.

import { test, expect } from '@playwright/test';

    // playwright.config.ts
   /*  import { defineConfig } from '@playwright/test';

    export default defineConfig({
        reporter: [
            ['list'],                          // Terminal list
            ['html', { open: 'on-failure' }],   // Interactive HTML
            ['json', { outputFile: 'results.json' }],  // Data for analysis
            ['allure-playwright'],    
        ],
    }); */

test.beforeEach('launching app', async ({ page }) => {

    await page.goto("https://demowebshop.tricentis.com/")

})

test('logotest', async ({ page }) => {
    await expect(page.locator("img[alt='Tricentis Demo Web Shop']")).toBeVisible();
});

test('title test', async ({ page }) => {
    expect(await page.title()).toContain("Demo Web Shop1");
});

test('search test', async ({ page }) => {
    await page.locator('#small-searchterms').fill("laptop");  // fill teh text in search box
    await page.locator("input[value='Search']").click();      // click on the button
    await expect.soft(page.locator('h2 a').nth(0)).toContainText("laptop", { ignoreCase: true });

});