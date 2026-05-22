
/*
open app   -- beforeAll()

login  -- beforeEach()
    find products
logout  -- afterEach()

login
    add product to cart
logout

close app  -- afterAll()

*/
import { test, expect, Page } from '@playwright/test';

let page: Page;

test.beforeAll('Open app', async ({ browser }) => {

    page = await browser.newPage();

    await page.goto("https://www.demoblaze.com/index.html")

})

test.afterAll('Closing App', async () => {
    await page.close();
});


test.beforeEach('Login', async () => {
    await page.locator('#login2').click();
    await page.locator('#loginusername').fill('pavanol');
    await page.locator('#loginpassword').fill('test@123');
    await page.locator("button[onclick='logIn()']").click();
    await page.waitForTimeout(2000);
})

test.afterEach('Login', async () => {
    await page.locator('#logout2').click();
})


test.describe('mygroup', async () => {
    test('Find NoOf products', async () => {
        const products = page.locator('#tbodyid .hrefch');
        const count = await products.count();
        console.log('Number of products:', count);
        await expect(products).toHaveCount(9);
    });

    test('Add Product to cart', async () => {
        await page.locator("text='Samsung galaxy s6'").click();

        // Handle alert before the click
        page.on('dialog', async (dialog) => {
            expect(dialog.message()).toContain('Product added');
            await dialog.accept();
        });

        await page.locator('.btn.btn-success.btn-lg').click();
    });

})

//  how to use hooks (beforeAll, afterAll, beforeEach, afterEach) in Playwright test suites.
// Hooks allow you to set up preconditions and postconditions for your tests, such as initializing 
// test data,cleaning up after tests, or performing actions before/after each test or suite.
// example, we have two test suites: "Login & Secure Area Suite" and "Account Management Suite",
// each with its own hooks to manage setup and teardown processes.

// import { test, expect } from '@playwright/test';
// ---- Global Hooks (apply to all suites in this file) ----
test.beforeAll(async () => {
  console.log('🌍 Global beforeAll: setting up test data or environment...');
});

test.afterAll(async () => {
  console.log('🧹 Global afterAll: cleaning up global stuff after all suites are done.');
});

test.beforeEach(async ({ page }) => {
  console.log('🔄 Global beforeEach: runs before every test across all suites');
});

test.afterEach(async ({ page }) => {
  console.log('✅ Global afterEach: runs after every test across all suites');
});

// ---- Suite 1: Login & Secure Area ----
test.describe('@smoke Login & Secure Area Suite', () => {
  test.beforeAll(async () => {
    console.log('👉 Login suite setup — maybe launch a mock server or prepare login data');
  });

  test.afterAll(async () => {
    console.log('👈 Login suite teardown — cleanup login stuff');
  });

  test.beforeEach(async ({ page }) => {
    console.log('➡️ Navigating to login page');
    await page.goto('https://the-internet.herokuapp.com/login');
  });

  test.afterEach(async ({ page }) => {
    console.log('↩️ Checking if logout button exists...');
    if (await page.isVisible('a.button')) {
      await page.click('a.button');
      console.log('🚪 Logged out successfully');
    }
  });

  test('Successful login shows secure area', async ({ page }) => {
    await page.fill('input#username', 'tomsmith');
    await page.fill('input#password', 'SuperSecretPassword!');
    await page.click('button[type="submit"]');
    await expect(page.locator('h2')).toHaveText('Secure Area');
  });

  test('Invalid login shows error message', async ({ page }) => {
    await page.fill('input#username', 'tomsmith');
    await page.fill('input#password', 'wrongpassword');
    await page.click('button[type="submit"]');
    await expect(page.locator('#flash')).toContainText('Your password is invalid!');
  });
});

// ---- Suite 2: Account Management ----
test.describe('@RegressionTest Account Management Suite', () => {
  test.beforeEach(async ({ page }) => {
    console.log('➡️ Going to account page (assuming already logged in)');
    await page.goto('https://the-internet.herokuapp.com/secure');
  });

  test('Change user name (mock demo)', async ({ page }) => {
    console.log('✏️ Changing username (demo element)');
    // just a pretend action, since this demo site doesn’t have account editing
    await expect(page.locator('h2')).toHaveText('Secure Area');
  });

  test('Verify secure area content', async ({ page }) => {
    console.log('🔍 Verifying secure page content');
    await expect(page.locator('.example')).toContainText('Welcome to the Secure Area');
  });
});


