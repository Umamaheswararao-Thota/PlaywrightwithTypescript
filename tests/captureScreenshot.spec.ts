// Capture Screenshot / Page Screenshots 
import { test, expect } from '@playwright/test'
import fs from 'fs'

// Normal/Basic
test('Using general png,jpg', async ({ page }) => {
    // Navigate to the Playwright dev page
    await page.goto('https://playwright.dev/');
    // path for screenshot "png" - bydefault
    await page.screenshot({ path: 'screenshots/basic1.jpg' });

}
)
// Using jpeg with quality
test('Using jpeg Screenshot', async ({ page }) => {
    // Navigate to the Playwright dev page
    await page.goto('https://playwright.dev/');
    // path for screenshot "jpeg" , 0-100
    await page.screenshot({ path: 'screenshots/basic3.jpg', type: 'jpeg', quality: 80 });
}
)
// Using fs, Buffer
test('Using fs,Buffer', async ({ page }) => {
    // Navigate to the Playwright dev page
    await page.goto('https://playwright.dev/');
    // Buffer - Raw binary data(stored in ram)
    const buffer = await page.screenshot();
    // another way
    //expect(buffer).toBeInstanceOf(Buffer); // Check type
    //expect(buffer.length).toBeGreaterThan(0); // Ensure buffer not empty
    // file sync
    fs.writeFileSync('screenshot.png', buffer);

}
)
// Using full page
test('Using Full Page', async ({ page }) => {
    // Navigate to the Playwright dev page
    await page.goto('https://playwright.dev/');
    // full page screenshot
    await page.screenshot({ path: 'screenshots/fullpage.png', fullPage: true });
    //await page.screenshot({path:'screenshots/fullpage.png', fullPage:false });

}
)
// Using Clipped
test('Using Clipped', async ({ page }) => {
    // Navigate to the Playwright dev page
    await page.goto('https://playwright.dev/');
    // Clip
    await page.screenshot({
        path: 'screenshots/clipped.png',
        clip:
        {
            x: 0,
            y: 0,
            width: 800,
            height: 600,
        }
    });

}
)
// Using Element locator
test('Using Element locator', async ({ page }) => {
    // Navigate to the Playwright dev page
    await page.goto('https://playwright.dev/');
    // Specific 'Web element' screenshot, prereq: element should be visible, will fail if element is hidden
    const element = page.getByRole('link', { name: 'GET STARTED' });
    await element.screenshot({ path: 'element.png' });

}
)
// Using Background
test('Using Removes background', async ({ page }) => {
    // Navigate to the Playwright dev page
    await page.goto('https://playwright.dev/');
    // Removes background - makes it transparent - omit background
    await page.screenshot({
        path: 'screenshots/transparent.png',
        omitBackground: true,

    });

}
)

// Using Timeout
test('Using Timeout', async ({ page }) => {
    // Navigate to the Playwright dev page
    await page.goto('https://playwright.dev/');
    // Slow loading pages, heavy UI rendering
    await page.screenshot({
        path: 'screenshots/timeout.png',
        timeout: 30000,

    });

}
)
// Using Animations
test('Using Animations', async ({ page }) => {
    // Navigate to the Playwright dev page
    await page.goto('https://playwright.dev/');
    // Animations allow, disabled
    await page.screenshot({
        path: 'screenshots/animations.png',
        animations: 'disabled'

    });
}
)

// Solution 7: Scale Screenshot
test('scale screenshot', async ({ page }) => {
    await page.goto('https://playwright.dev'); // Open page
    await page.screenshot({
        path: 'screenshots/scale.png', // Save file
        scale: 'css', // Scaling option
    });
});

// Solution 10: Hide Caret
test('hide caret', async ({ page }) => {
    await page.goto('https://playwright.dev'); // Open page
    await page.screenshot({
        path: 'screenshots/caret.png', // Save file
        caret: 'hide', // Hide cursor
    });
});

// Solution 11: Multiple Screenshots
test('multiple screenshots', async ({ page }) => {
    await page.goto('https://playwright.dev'); // Open page
    await page.screenshot({ path: 'screenshots/step1.png' }); // First screenshot
    await page.getByRole('link', { name: 'Get started' }).click(); // Click link
    await page.screenshot({ path: 'screenshots/step2.png' }); // Second screenshot
});

// Solution 12: Mask Elements
test('mask screenshot', async ({ page }) => {
    await page.goto('https://playwright.dev'); // Open page
    await page.screenshot({
        path: 'screenshots/mask.png', // Save file
        mask: [page.locator('nav')], // Mask navigation bar
        maskColor: '#FF00FF', // Mask color
    });
});




