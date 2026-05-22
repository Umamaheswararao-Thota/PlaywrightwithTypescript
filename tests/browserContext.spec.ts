// This test demonstrates how to use browser contexts in Playwright.
// A browser context is an isolated environment within a browser instance, 
// allowing you to create multiple independent sessions. 
// Each context can have its own cookies, cache, and local storage, making it ideal for testing 
// scenarios that require multiple users or applications.
import { test, expect, Page, chromium, firefox, webkit } from "@playwright/test";
//import { test, expect, chromium } from '@playwright/test';
//browser-->context-->page

test('browser settings', async () => {

    const browser = await chromium.launch({ headless: false });  // runs in headed mode - we can see UI
    //const browser=await chromium.launch({headless:true});  // runs in headedless mode - we can't see UI

    const context = await browser.newContext(
        {
            viewport: { width: 1200, height: 800 },
            locale: 'en-US',
            //proxy:{server:'http://myproxy.com:3245'}
            ignoreHTTPSErrors: true

        }
    );
    const page = await context.newPage();
    //  Simulate maximize the page: set large viewport size
    await page.setViewportSize({ width: 1520, height: 1080 });// maximize the page by setting size
    //Minimize the page : (Not Directly Supported)
    // Simulate minimize
    //await page.setViewportSize({ width: 1, height: 1 });
    await page.goto("https://www.google.com/");
    //await page.goto("https://expired.badssl.com/");
    console.log("title of the page:", await page.title());

    // await page.waitForTimeout(5000);

})

// Browser ---> Context ----> pages
//Browser ---> chromium, firefox, webkit
//Context ---> we can have multiple contexts for multiple users/apps for the same browser 
// provide a way to operate multiple independent browser sessions.
//page ---> New Tab, Window, Popup

test("Browser context demo", async () => {

    const browser = await chromium.launch();  // Create browser
    const context = await browser.newContext();  // create context

    // creating 2 pages
    const page1 = await context.newPage();
    const page2 = await context.newPage();
    console.log("No of pages created:", context.pages().length); //2

    await page1.goto("https://playwright.dev/");
    await expect(page1).toHaveTitle("Fast and reliable end-to-end testing for modern web apps | Playwright")

    await page2.goto("https://www.selenium.dev/");
    await expect(page2).toHaveTitle("Selenium");

    // await page1.waitForTimeout(2000);
    // await page2.waitForTimeout(2000);
})

// Page,Browser,BrowserContext closing info:
     // await this.page.close();
     // await this.context.close();
     // await this.browser.close();

/* In Pw, closing resources follows a hierarchical structure where closing a parent automatically 
closes all its children. */
// 1. Hierarchy & Automatic Closure:
   /* Browser.close(): This is the top-level command.Closing the Browser instance will automatically
     close all associated BrowserContexts and their Pages.
    BrowserContext.close(): Closing a BrowserContext will close all Pages (tabs) within that 
    specific context, but leaves other contexts or the main browser instance running.
    Page.close(): This only closes the individual tab or window. It does not affect other pages 
    in the same context or the browser itself.  */

// 2. Usage Examples (TypeScript)
// Depending on how you manage your Playwright session, the cleanup method varies:

    // Closing a Single Page:
    // await page.close();

    // Use this to clean up specific tabs during a long-running session.
    // Closing a Context (Recommended for Clean-up):

    // await context.close();

    /* Explicitly closing the context ensures that all related artifacts like HAR files or videos are 
    fully saved before the browser shuts down. */
    // Closing the Entire Browser:
    // await browser.close();

   /*  This is typically used at the very end of your script to dispose of the browser application and 
    release system resources.  */

  // 3. Key Best Practices:

 /* Isolation: If you are using the Playwright Test runner, you generally do not need to manually 
    call these close methods. Playwright manages test isolation by creating and closing a fresh 
    context/page for every test automatically.
    Graceful Exit: It is considered best practice to explicitly close any context you manually 
    created with browser.newContext() before calling browser.close() to ensure a graceful shutdown 
    and avoid hanging processes.
    Default Context: Note that you cannot close a "default" browser context created via browserType.
    launchPersistentContext(). */