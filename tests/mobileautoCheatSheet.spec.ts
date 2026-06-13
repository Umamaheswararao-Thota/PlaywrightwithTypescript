
// Using Codegen test steps way to demonstrate mobile automation with Playwright.
import { test, expect, devices } from '@playwright/test';
/* Playwright's Codegen (test generator) supports mobile emulation,allowing you to 
    record tests that simulate specific mobile devices,viewports,and touch interactions. */
// Quick Start Command:
// To start recording a specific mobile device, use the --device flag with a supported device name: 
// cmd: npx playwright codegen --device="iPhone 13" https://example.com 
// cmd: npx playwright codegen <url>
// Pixel 5", "iPhone 12 Pro","iPad Mini, Andriod

test.use({
  ...devices['iPhone 15 Pro Max'], // iPhone 15,14,Pro Max,Pixel 4, 3
});

test('test', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  // assertions
  await expect(page).toHaveURL('https://playwright.dev/');
  await page.getByRole('link', { name: 'Get started' }).click();
  await page.getByRole('heading', { name: 'IntroductionDirect link to' }).click();
  await page.getByRole('heading', { name: 'Installing PlaywrightDirect' }).click();
  await page.getByRole('heading', { name: 'What\'s InstalledDirect link' }).click();
  await page.getByRole('button', { name: 'Toggle navigation bar' }).click();
  await page.getByRole('link', { name: 'Trace viewer' }).first().click();
  await page.getByRole('heading', { name: 'Opening the traceDirect link' }).click();

});

/* Key Mobile Configuration Flags:
You can further customize the mobile environment using additional CLI flags:
    --device="<name>" -> Emulates a specific device (e.g.,"Pixel 5","iPhone 12 Pro","iPad Mini").
    --viewport-size=width,height -> Manually sets the screen dimensions(e.g.--viewport-size=375,667).
    --color-scheme=dark --> Simulates Dark Mode during the recording.
    --save-storage=auth.json -> Saves login cookies and session state so you can skip login steps 
                                 in future recordings. 
 How to Use Mobile Codegen:
    Run the Command: Execute the codegen command with your desired device in the terminal.
    Perform Actions: Interact with the mobile-view website (e.g.clicking the "hamburger" menu 
    or using touch-friendly buttons).
    Add Assertions: Use the toolbar icons in the Playwright Inspector to verify visibility, text, 
    or values.
    Copy Code: Once finished, copy the generated code(available in TypeScript, JavaScript, Python,
     Java, or .NET) into your test suite. 

Limitations to Note:
    Mobile Web Only: Playwright emulates mobile browsers(like Mobile Safari or Chrome for Android); 
    it does not test native mobile apps(.apk or .ipa files). 
    For native apps, tools like Appium are required.
    Manual Toggle: Avoid using the browser's internal "DevTools" to toggle mobile view 
    manually while Codegen is running, as this can cause conflicts; 
    always use the --device CLI flag instead. */

// ---------------------------------------->>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
// ---------------------------------------->>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
// Mobile Automation with Playwright - Interview Cheat Sheet
// 1. Essential Imports & Setup:
// Basic Imports:
// import { test, devices, expect } from '@playwright/test';
// import { SauceMobilePage } from './pages/SauceMobilePage';
// Device configuration: 
// const android = devices['Pixel 5'];
// const iPhone = devices['iPhone 12'];

// Test Structure:
/* test.describe('Mobile Test Suite', () => {
test('Test case name', async ({ browser }) => {
const context = await browser.newContext({ ...android });
const page = await context.newPage();
const app = new SauceMobilePage(page); */ 
// Test steps... await context.close(); // Always cleanup! }); });
// Tip: Always close the context at the end to prevent memory leaks in CI/CD pipelines.

// 2. Page Object Model Pattern:
// Class Structure:
/* export class SauceMobilePage { 
readonly page: Page; 
readonly username: Locator; 
readonly password: Locator;
constructor(page: Page) { 
this.page = page; 
this.username = page.locator('#user-name'); 
this.password = page.locator('#password'); 
} async login(user: string, pass: string) { 
 await this.username.fill(user); 
 await this.password.fill(pass); 
 await this.loginBtn.click(); 
 await expect(this.page).toHaveURL(/inventory/); } }
 */
// Locator Priority (Best to Worst):
// Priority Selector Example Reason:
/* 1⃣ data-testid [data-testid="submit"] Most stable, intent-based
2⃣ ID #login-button Unique, fast
3⃣ ARIA labels role="button", name="Login" Accessibility-friendly
4⃣ CSS classes .login-form Decent but styling-dependent
5⃣ XPath */ //button[contains(text(),'Login')] ❌ Slow, brittle - avoid!

// 3. Mobile-Specific Anti-Flake Patterns:
// Pattern 1: Close Menu Before Interaction:
// ❌ Flaky Code:
// await app.openMenu(); await app.addProductToCart(); // Error: Element click intercepted!
// ✅ Stable Code: // Overlay cleared, click succeeds
// await app.openMenu(); await app.closeMenuIfOpen(); await app.addProductToCart();

// Pattern 2: Scroll Into View:
/* async addProductToCart() { await this.closeMenuIfOpen(); 
  await this.addToCartBtn.scrollIntoViewIfNeeded(); //
􀀁 Critical! await this.addToCartBtn.click(); } */
//WARNING:Mobile viewports are small(320-414px).Always scroll elements into view before interaction.

// Pattern 3: Smart Assertions (No Hardcoded Waits):
// ❌ Bad Practice:
// await page.waitForTimeout(3000); const text = await el.textContent(); 
// if (text !== '1') throw Error();
// ✅ Good Practice:
// await expect(el).toHaveText('1'); // Auto-retries for 5 seconds // Clear error messages

// 4. Device Emulation:
// Available Device Profiles:
// devices['Pixel 5'] // Android - 393×851 devices['Pixel 5'] 
// iOS - 390×844 devices['iPad Pro'] // Tablet -
// 1024×1366 devices['Galaxy S9+'] // Android - 320×658

// Custom Device Configuration:
/* const context = await browser.newContext({ viewport:{ width: 375, height: 667 }, userAgent: 'Mozilla/5.0
(iPhone; CPU iPhone OS 14_0...)', deviceScaleFactor: 2, isMobile: true, hasTouch: true, 
// 􀀁 Enable touch events! geolocation:{latitude: 37.7749, longitude: -122.4194}, permissions:['geolocation'] }); */

// Orientation Changes:
// Portrait await page.setViewportSize({ width: 393, height: 851 }); 
// Landscape await page.setViewportSize({ width: 851, height: 393 }); 
// await page.waitForTimeout(500); // Wait for CSS transitions

// 5. Network Conditions Testing:
// Slow 3G Simulation:
/* const client = await page.context().newCDPSession(page); 
  await client.send('Network.emulateNetworkConditions',
{ offline: false, downloadThroughput: 50 * 1024 / 8, 
 // 50 Kbps uploadThroughput: 50 * 1024 / 8, 
 // 50 Kbps latency: 2000 // 2 seconds }); */
// Offline Mode:
// const context = await browser.newContext({ offline: true // 􀀃 No network });

// 6. Touch Gestures:
//Swipe Gesture:
/* async swipeUp() { await page.mouse.move(200, 400); await page.mouse.down(); 
await page.mouse.move(200, 100, {steps: 10 }); await page.mouse.up(); } */
// Long Press:
// await element.click({ delay: 3000 }); // 3-second press
// Tap:
// await page.touchscreen.tap(200, 300);

// 7. Key Assertions:
/* Assertion       Use Case             Example
toBeVisible()  Element renders          await expect(menu).toBeVisible();
toHaveURL()    Navigation success         await expect(page).toHaveURL(/inventory/);
toHaveText()   Content validation        await expect(badge).toHaveText('1');
toBeEnabled()   Interactive state        await expect(button).toBeEnabled();
toContainText()  Partial match          await expect(el).toContainText('Success');
not.toBeVisible()  Element hidden       await expect(menu).not.toBeVisible(); */
// 􀀂 ALL ASSERTIONS AUTO-RETRY FOR 5 SECONDS! This eliminates race conditions.

// 8. Common Mobile Test Scenarios:
// Cross-Device Testing:// Run same test on Android + iOS
/*  const devices = [ { name: 'Android', config: devices['Pixel 5'] }, 
 {                    name: 'iOS', config: devices['iPhone 12']
   } ]; 
 for (const device of devices) { 
    const context = await browser.newContext(device.config); // Run same test on both devices
         }

// Complete E2E Flow:
await app.goto(); 
await app.login('standard_user', 'secret_sauce'); 
await app.addProductToCart(); 
await app.navigateToCart(); 
await page.locator('#checkout').click(); // Fill form... 
// await page.locator('#finish').click(); 
// await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!');

// Product Sorting:
await page.locator('.product_sort_container').selectOption('za'); await page.waitForTimeout(500); 
// Wait for re-render:
// const firstProduct = await page.locator('.inventory_item_name').first().textContent();
 */
// 9. Performance Testing:
// Measure Page Load Time:
/* const metrics = await page.evaluate(() => { const perf = performance.getEntriesByType('navigation')[0]; return
{ domContentLoaded: perf.domContentLoadedEventEnd - perf.fetchStart, loadComplete: perf.loadEventEnd -
perf.fetchStart, firstPaint: performance.getEntriesByType('paint')[0]?.startTime }; }); console.log('Page load
time:', metrics.loadComplete, 'ms'); expect(metrics.loadComplete).toBeLessThan(3000); // < 3 seconds */

// 10. Top Interview Questions:
/* Q: What's the difference between browser.newContext() and browser.newPage()?
 A: newContext() creates an isolated session (like incognito) with separate cookies/storage. 
 It's where you apply device emulation. newPage() creates a tab within an existing context.
 */
/* Q: Why do mobile tests fail with "element not clickable" errors?
A: Three main causes:
1. Menu overlays blocking clicks → Close overlays first
2. Element off-screen → Use scrollIntoViewIfNeeded()
3. Element still animating → Wait with assertions
 */
/* Q: How do you handle flaky tests?
• Use auto-waiting assertions (expect().toBeVisible())
• Close overlays before interactions
• Enable retries: test.describe.configure({ retries: 2 })
• Take screenshots on failure
• Use networkidle wait state */

/* Q: What's hasTouch and why is it important?
A: hasTouch: true enables touch events (touchstart,touchend).Without it,touch event handlers 
   won't fire and you'll miss mobile-specific bugs. */
/*
Q: Explain the Page Object Model benefits.
• Centralized locator management (change once, fix everywhere)
• Reusable methods across tests
• Improved readability (app.login() vs raw selectors)
• Easier maintenance when UI changes. */

/* 11. Common Pitfalls Checklist
❌ DON'T                        ✅ DO
await page.waitForTimeout(3000) -> await expect(el).toBeVisible()
Forget to close context          --> await context.close()
Use XPath: //div[3]/button[2]   --> Use data-testid or ID selectors
Ignore menu overlays            --> await app.closeMenuIfOpen()
Skip scrollIntoView             --> await el.scrollIntoViewIfNeeded()
hasTouch: false (default)       --> hasTouch: true for mobile
Test only one device            --> Test Android + iOS
Skip orientation testing        --> Test portrait & landscape */

/* 12. Best Practices Summary:
1. Device Emulation: Always use device descriptors with hasTouch: true
2. Overlay Management: Close menus/modals before interacting with base page
3. Smart Waits: Use assertions with auto-retry, never hardcoded timeouts
4. Viewport Awareness: Use scrollIntoViewIfNeeded() for off-screen elements
5. Cross-Device Testing: Test on multiple devices and orientations
6. Network Testing: Simulate slow 3G and offline conditions
7. Screenshots: Capture after state changes for debugging
8. Page Object Model: Centralize locators and methods */

// 13. Quick Reference Commands:
// Run tests: npx playwright test --project=mobile 
// Run specific test:npx playwright test mobile.spec.ts
// Debug mode: npx playwright test --debug 
// Headed mode(see browser): npx playwright test --headed 
// Generate codegen: npx playwright codegen --device="Pixel 5" https://example.com 
// View report: npx playwright show-report

// You're Ready for Mobile Testing Interviews!
// Master these patterns and you'll excel in any mobile automation role.