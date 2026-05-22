
// This file demonstrates various waiting strategies in Playwright, including auto-waiting, 
// custom timeouts, noWaitAfter, waitFor, actionability checks, and best practices for handling 
// waits in tests. Each test case illustrates a different approach to waiting for elements or 
// actions to be ready before proceeding with assertions or interactions.
import { test, expect } from '@playwright/test'
import { defineConfig } from '@playwright/test';
export default

    // playwright auto wait -->Attached to dom, visible & stable(No animation), Enabled
    // Normal
    test('Using custom timeout', async ({ page }) => {
        // Navigate to the Playwright dev page
        await page.goto('https://playwright.dev/');
        // assertions
        await expect(page).toHaveURL('https://playwright.dev/');
        //await expect(page).toHaveTitle(/Playwright/);
        // await page.waitForTimeout(3000); // do not use this wait
        // 10 secs - override the default 'await' timeout for this action
        await page.getByRole('link', { name: 'GET STARTED' }).click({ timeout: 10000 });

    }
    )

// noWaitAfter
test('Using noWaitAfter', async ({ page }) => {
    // Navigate to the Playwright dev page
    await page.goto('https://playwright.dev/');
    // click playwright should wait or not after click, disabling the auto wait of playwright
    // noWaitAfter --> navigation manually, slow/unreliable, custom control
    await page.getByRole('link', { name: 'GET STARTED' }).click({ noWaitAfter: true });

}
)

// waitFor
test('Using waitFor', async ({ page }) => {
    // Navigate to the Playwright dev page
    await page.goto('https://playwright.dev/');
    //Explicit wait - Keep on checking until the element is visible in the DOM
    //visible/hidden - Element is visible to the user/element exists but not visible 
    // attached/detached- element is present on DOM/Element is removed from DOM
    const startedButton = await page.getByRole('link', { name: 'GET STARTED' });
    await startedButton.waitFor({ state: 'visible', timeout: 10000, }); //undefined
    await expect(startedButton).toBeVisible();

}
)

// Actionability check
test('Using Actionability check', async ({ page }) => {
    // Navigate to the Playwright dev page
    await page.goto('https://playwright.dev/');
    // Action check, Enabled - should not disabled, Recieve event - click, Attached
    const startedButton = await page.getByRole('link', { name: 'GET STARTED' });
    await startedButton.click(); //Action

}
)

// Expect assertion
test('Using expect assertion', async ({ page }) => {
    // Navigate to the Playwright dev page
    await page.goto('https://playwright.dev/');
    // expect assertion, Auto wait for assertions - auto retry until passing or timeout
    const startedButton = await page.getByRole('link', { name: 'GET STARTED' });
    await expect(startedButton).toContainText('STARTED');
    await expect(page.locator('startedButton')).toBeVisible();
    //await expect(locator).toBeVisible({timeout:40000});

}
)

// test('Using default playwright.config.ts file', async ({page}) => {
// Global timeout all tests in framework in 'config.ts' file
defineConfig({
    timeout: 60000, //Applies all the tests(5 secs)
    testDir: './tests',
    use: {
        baseURL: 'https://zigzag.lk',
        actionTimeout: 10000, // Clicks, fills
        navigationTimeout: 30000 // page navigation back,front
    },

}
);
 
// Complete timeout hierarchy
// Type           Applies to      Priority
// Scripttimeout  Specific step    P1
// ExpectTimeout  Assertions       P2
// action timeout Actions(Click)   P3
// test timeout   entire test      P4

// Solution 10: Best Practices
// Explanation:
// 1. Avoid manual waits
// 2. Use assertions
// 3. Use proper locators
// 4. Increase timeout when needed

test('best practices', async ({ page }) => {
    await page.goto('https://playwright.dev');
    await page.getByRole('link', { name: 'Get started' }).click();
    await expect(page).toHaveURL(/.*intro/);
});

// Sol 8: Trial Run
// Explanation: Trial mode checks if action is possible without actually performing it.
test('trial run', async ({ page }) => {
    await page.goto('https://playwright.dev');
    //await page.pause();
    await page.getByRole('link', { name: 'Get started' }).click({ trial: true });
});

// Solution 6: Force Action
// Explanation: Force option bypasses all actionability checks.
// Use only when necessary as it may hide real issues.
test('force action', async ({ page }) => {
    await page.goto('https://playwright.dev');
    await page.locator('h1').click({ force: true });
});

// Solution 1: Auto-Wait for Click
// Explanation: Playwright automatically waits for the element to be visible,
// enabled, stable, and ready before performing click action.
test('auto-wait for click', async ({ page }) => {
    await page.goto('https://playwright.dev');
    await page.getByRole('link', { name: 'Get started' }).click();
    await expect(page).toHaveURL(/.*intro/);
});

// Solution 2: Auto-Wait for Fill
// Explanation: Playwright waits until the input field is visible and editable
// before entering text.
test('auto-wait for fill', async ({ page }) => {
    await page.goto('https://playwright.dev');
    await page.getByRole('button', { name: 'Search' }).click();
    const searchInput = page.getByPlaceholder('Search docs');
    await searchInput.fill('test');
    await expect(searchInput).toHaveValue('test');
});


