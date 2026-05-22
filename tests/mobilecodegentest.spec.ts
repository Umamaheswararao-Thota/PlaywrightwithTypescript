// using Codegen test steps way
import { test, expect, devices } from '@playwright/test';
/* Playwright's Codegen (test generator) supports mobile emulation,allowing you to 
    record tests that simulate specific mobile devices,viewports,and touch interactions. */
// Quick Start Command:
// To start recording a specific mobile device, use the --device flag with a supported device name: 
// cmd: npx playwright codegen --device="iPhone 13" https://example.com 
// cmd: npx playwright codegen <url>
// Pixel 5", "iPhone 12 Pro","iPad Mini, Andriod

test.use({
  ...devices['iPhone 15 Pro'], // iPhone 15,14,Pro Max,Pixel 4, 3
});

test.only('test', async ({ page }) => {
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