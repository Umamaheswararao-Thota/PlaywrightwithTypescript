
// Mobile browser testing
// Simulation - > it will emitate the behaviour
// Emulation --> real time device testing(real time environment)
// 'Browser' is the actual browser instance. 
// 'BrowserContext' is an isolated environment inside the browser like an incognito session. 
// 'Page' is a tab within a context where your test steps execute. 
// Contexts provide isolation, and pages represent the UI your script interacts with.
// Mobile UI behaviour,responsive,screen,touch events,mobile layout,
// cross device testing-(iphone,Andriod,tablet)

import { test, expect, devices } from '@playwright/test';
// Emulation --> real time device testing(real time environment)
// iPhone mobile device
test('iPhone mobile emulation', async ({ browser }) => {
    const iPhone = devices['iPhone 15 Pro']; // iPhone 15,Blackberry PlayBook, Galaxy Tab S4
    const context = await browser.newContext({

        ...iPhone, //Spread operator in TS

    });
    // browser - chrome, context - incognito(mobile), page- page/tab
    const page = await context.newPage();
    // Steps to perform on mobile view
    await page.goto('https://playwright.dev', { waitUntil: 'load' });
    // assert title
    await expect(page).toHaveTitle(/Playwright/);
    // assert url 
    await expect(page).toHaveURL('https://playwright.dev');
    await page.getByRole('link', { name: 'GET STARTED' }).click();
    // last element 
    const insta = await page.getByText('Installation').nth(-1).textContent();
    console.log(insta);
    // click on link
    await page.getByRole('link', { name: 'How to install Playwright' }).click();
    const install = await page.locator('#installing-playwright').nth(0).innerText();
    console.log(install);
    await page.locator('.DocSearch-Search-Icon').click();
    await page.getByRole('searchbox', { name: 'Search' }).fill('mobile');
    // first element
    await page.locator('.DocSearch-Hit-Container').nth(0).click();
    // Navigate to back page
    await page.goBack();
    const instal = await page.getByText('Installation').nth(-1).textContent();
    console.log(instal);
    // Navigate to forward page
    await page.goForward();
    // Reload the page
    await page.reload();
    // browserContext close
    await context.close();

});

// Android mobile device
test('Andriod mobile emulation test case', async ({ browser }) => {
    const android = devices['Galaxy S24'];  // Galaxy S24
    const context = await browser.newContext({

        ...android,

    });
    // browser - chrome, context - incognito(mobile), page- page/tab
    const page = await context.newPage();
    // Steps to perform on mobile view
    await page.goto('https://artoftesting.com/samplesiteforselenium', { waitUntil: 'load' });
    // assert url 
    await expect(page).toHaveURL('https://artoftesting.com/samplesiteforselenium');
    // click on firstradio button
    await page.locator('#male').click();
    // click on check box
    await page.locator('.Automation').check();
    // dropdown
    await page.locator('#testingDropdown').click();
    //  disappearing dropdown select
    // await page.locator('#performance').click();
    // Reload the page
    await page.reload();
    // browserContext close
    await context.close();

});


// Pixel mobile device
test('Pixel mobile emulation test case', async ({ browser }) => {
    const pixel = devices['Pixel 7'];  // Pixel 7
    const context = await browser.newContext({

        ...pixel,

    });
    // browser - chrome, context - incognito(mobile), page- page/tab
    const page = await context.newPage();
    // Steps to perform on mobile view
    await page.goto('https://artoftesting.com/samplesiteforselenium', { waitUntil: 'load' });
    // assert url 
    await expect(page).toHaveURL('https://artoftesting.com/samplesiteforselenium');
    // click on firstradio button
    await page.locator('#male').click();
    // click on check box
    await page.locator('.Automation').check();
    // dropdown
    await page.locator('#testingDropdown').click();
    //  disappearing dropdown select
    // await page.locator('#performance').click();
    // Reload the page
    await page.reload();
    // browserContext close
    await context.close();

});

// iPad Tablet device
test('iPad tablet emulation test case', async ({ browser }) => {
    const iPad = devices['iPad Mini'];  // iPad Pro 11
    const context = await browser.newContext({

        ...iPad,

    });
    // browser - Chrome, context - incognito(mobile), page- page/tab
    const page = await context.newPage();
    // Steps to perform on mobile view
    await page.goto('https://artoftesting.com/samplesiteforselenium', { waitUntil: 'load' });
    // assert url 
    await expect(page).toHaveURL('https://artoftesting.com/samplesiteforselenium');
    // click on firstradio button
    await page.locator('#male').click();
    // click on check box
    await page.locator('.Automation').check();
    // dropdown
    await page.locator('#testingDropdown').click();
    //  disappearing dropdown select
    // await page.locator('#performance').click();
    // Reload the page
    await page.reload();
    // browserContext close
    await context.close();


});

// iPhonelandscape  device
test('iPhonelandscape emulation test case', async ({ browser }) => {
    const iPhonelandscape = devices['iPhone 15 Pro Max landscape'];  
    const context = await browser.newContext({

        ...iPhonelandscape,

    });
    // browser - chrome, context - incognito(mobile), page- page/tab
    const page = await context.newPage();
    // Steps to perform on mobile view
    await page.goto('https://artoftesting.com/samplesiteforselenium', { waitUntil: 'load' });
    // assert url 
    await expect(page).toHaveURL('https://artoftesting.com/samplesiteforselenium');
    // click on firstradio button
    await page.locator('#male').click();
    // click on check box
    await page.locator('.Automation').check();
    // dropdown
    await page.locator('#testingDropdown').click();
    await page.waitForTimeout(5000);
    //  disappearing dropdown select
    // await page.locator('#performance').click();
    // Reload the page
    await page.reload();
    // browserContext close
    await context.close();


});
