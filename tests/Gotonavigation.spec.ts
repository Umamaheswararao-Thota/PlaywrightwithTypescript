// Goto Navigation 
import { test, expect } from '@playwright/test'; // Import Playwright test functions

// Solution 1: Basic Goto
test('basic goto', async ({ page }) => { // Define test case
    await page.goto('https://playwright.dev'); // Navigate to URL
    await expect(page).toHaveURL('https://playwright.dev/'); // Verify URL
});

// Solution 2: Goto with Path
test('goto with path', async ({ page }) => {
    await page.goto('https://playwright.dev/docs/intro'); // Navigate to specific path
    await expect(page).toHaveURL(/.*intro/); // Validate URL using regex
});

// Solution 3: Goto with Query Parameters
test('goto with query params', async ({ page }) => {
    await page.goto('https://playwright.dev/docs/intro?tab=npm'); // Navigate with query params
    await expect(page).toHaveURL(/tab=npm/); // Validate query param
});

// Solution 4: Wait Until Load
test('wait until load', async ({ page }) => {
    await page.goto('https://playwright.dev', { waitUntil: 'load' }); // Wait for full page load
    await expect(page).toHaveTitle(/Playwright/); // Validate title
});

// Solution 5: Wait Until DOMContentLoaded
test('wait until domcontentloaded', async ({ page }) => {
    await page.goto('https://playwright.dev', { waitUntil: 'domcontentloaded' }); // Wait for DOM ready
    await expect(page.locator('h1')).toBeVisible(); // Check element visibility
});

// Solution 6: Wait Until NetworkIdle
test('wait until networkidle', async ({ page }) => {
    await page.goto('https://playwright.dev', { waitUntil: 'networkidle' }); // Wait until no network calls
    await expect(page).toHaveTitle(/Playwright/); // Validate title
});

// Solution 7: Wait Until Commit
test('wait until commit', async ({ page }) => {
    await page.goto('https://playwright.dev', { waitUntil: 'commit' }); // Wait until response received
    await expect(page.locator('body')).toBeVisible(); // Basic validation
});

// Solution 8: Goto with Timeout
test('goto with timeout', async ({ page }) => {
    await page.goto('https://playwright.dev', { timeout: 30000 }); // Set timeout to 30 seconds
    await expect(page).toHaveTitle(/Playwright/); // Validate title
});

// Solution 9: Goto Response
test('goto response', async ({ page }) => {
    const response = await page.goto('https://playwright.dev'); // Capture response
    expect(response).not.toBeNull(); // Ensure response exists
    expect(response!.status()).toBe(200); // Validate status code
    expect(response!.ok()).toBe(true); // Validate success
});

// Solution 10: Goto with Referer
test('goto with referer', async ({ page }) => {
    await page.goto('https://playwright.dev', { referer: 'https://google.com' }); // Set referer header
    await expect(page).toHaveTitle(/Playwright/); // Validate title
});

// Solution 11: Navigate to Different Pages
test('navigate multiple pages', async ({ page }) => {
    await page.goto('https://playwright.dev'); // First page
    await expect(page).toHaveTitle(/Playwright/);
    await page.goto('https://playwright.dev/docs/intro'); // Second page
    await expect(page).toHaveURL(/.*intro/);
});

// Solution 12: Handle Navigation Errors
test('handle navigation errors', async ({ page }) => {
    try {
        await page.goto('https://playwright.dev', { timeout: 5000 }); // Attempt navigation
        await expect(page).toHaveTitle(/Playwright/);
    } catch (error) {
        console.log('Navigation failed:', error); // Log error
        throw error; // Re-throw error
    }
});

// Solution 13: Relative URL Navigation
test('relative navigation', async ({ page }) => {
    await page.goto('https://playwright.dev'); // Base URL
    await page.goto('/docs/intro'); // Relative path navigation
    await expect(page).toHaveURL(/.*intro/); // Validate navigation
});

