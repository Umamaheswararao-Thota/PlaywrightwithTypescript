// mobile automation testing
import { test, expect, devices } from '@playwright/test';

// Q1. How will you emulate an iPhone device and validate the page title?
// Solution 1: iPhone Emulation
test('iPhone emulation', async ({ browser }) => {
    const iPhone = devices['iPhone 14'];
    const context = await browser.newContext({
        ...iPhone,
    });
    const page = await context.newPage();
    await page.goto('https://playwright.dev');
    await expect(page).toHaveTitle(/Playwright/);
    await context.close();
});

//Q2. How will you emulate an Android device (Pixel 5)?
// Solution 2: Android Emulation
test('Android emulation', async ({ browser }) => {
    const pixel = devices['Pixel 5'];
    const context = await browser.newContext({
        ...pixel,
    });
    const page = await context.newPage();
    await page.goto('https://playwright.dev');
    await expect(page).toHaveTitle(/Playwright/);
    await context.close();
});

// Q3. How will you test a tablet device like iPad?
// Solution 3: iPad Emulation
test('iPad emulation', async ({ browser }) => {
    const iPad = devices['iPad Mini'];
    const context = await browser.newContext({
        ...iPad,
    });
    const page = await context.newPage();
    await page.goto('https://playwright.dev');
    await expect(page).toHaveTitle(/Playwright/);
    await page.getByRole('link', { name: 'GET STARTED' }).click();
    await context.close();
});

/*  Q4. How will you create a custom mobile device configuration?
Hint -> Include:
viewport
userAgent
touch support */
// Solution 4: Custom Device
test('custom device', async ({ browser }) => {
    const context = await browser.newContext({
        viewport: { width: 390, height: 844 },
        userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 15_0 like Mac OS X)',
        deviceScaleFactor: 3,
        isMobile: true,
        hasTouch: true,
    });
    const page = await context.newPage();
    await page.goto('https://playwright.dev');
    await expect(page).toHaveTitle(/Playwright/);
    await context.close();
});

// Q5. How will you test the same device in landscape mode?
// Solution 5: Landscape Mode
test('landscape mode', async ({ browser }) => {
    const iPhoneLandscape = devices['iPhone 14 landscape'];
    const context = await browser.newContext({
        ...iPhoneLandscape,
    });
    const page = await context.newPage();
    await page.goto('https://playwright.dev');
    await expect(page).toHaveTitle(/Playwright/);
    await context.close();
});

// Q6. How will you run the same test across multiple devices dynamically?
// Solution 6: Multiple Devices
test('multiple devices', async ({ browser }) => {
    const deviceList = ['iPhone 14','Galaxy S24','Pixel 7','iPad Mini'];
    for (const deviceName of deviceList) {
        const device = devices[deviceName];
        const context = await browser.newContext({ ...device });
        const page = await context.newPage();
        await page.goto('https://playwright.dev');
        await expect(page).toHaveTitle(/Playwright/);
        await context.close();
    }
});

// Q7. How will you simulate a different locale and timezone?
// Solution 7: Device with Locale and Timezone
test('device with locale and timezone', async ({ browser }) => {
    const iPhone = devices['iPhone 14'];
    const context = await browser.newContext({
        ...iPhone,
        locale: 'ja-JP',
        timezoneId: 'Asia/Tokyo',
    });
    const page = await context.newPage();
    await page.goto('https://playwright.dev');
    await expect(page).toHaveTitle(/Playwright/);
    await context.close();
});

// Q8. How will you test location-based functionality (geolocation)?
// Solution 8: Device with Permissions and Geolocation
test('device with permissions and geolocation', async ({ browser }) => {
    const iPhone = devices['iPhone 14'];
    const context = await browser.newContext({
        ...iPhone,
        permissions: ['geolocation'],
        geolocation: { latitude: 35.6762, longitude: 139.6503 },
    });
    const page = await context.newPage();
    await page.goto('https://playwright.dev');
    await expect(page).toHaveTitle(/Playwright/);
    await context.close();
});

// Q9. How will you fetch and print available Playwright devices? */
// Solution 9: List Available Devices
test('list available devices', async ({ page }) => {
    // Log some available devices
    const deviceNames = Object.keys(devices).slice(0, 10);
    console.log('Available devices:', deviceNames);
    await page.goto('https://playwright.dev');
    await expect(page).toHaveTitle(/Playwright/);

});