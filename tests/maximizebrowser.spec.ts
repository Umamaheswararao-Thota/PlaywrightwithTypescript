// Maximize Browser window 

import { test, expect } from '@playwright/test'
// Maximize Browser page window
test('Maximize Browser', async ({ page }) => {
    // Navigate to the SauceDemo login page
    await page.goto('https://www.saucedemo.com/');
    // Viewport - set browser size
    await page.setViewportSize({ width: 1920, height: 1080 });
    // Username 
    await page.getByRole('textbox', { name: 'Username' }).fill('standard_user');
    // Password
    await page.getByRole('textbox', { name: 'Password' }).fill('secret_sauce');
    //Login
    await page.getByRole('button', { name: 'Login' }).click();
    // debug info
    console.log("Debug info");
    // Burger menu
    await page.getByRole('button', { name: 'Open Menu' }).click();
    // Logout
    await page.getByRole('link', { name: 'Logout' }).click();

});