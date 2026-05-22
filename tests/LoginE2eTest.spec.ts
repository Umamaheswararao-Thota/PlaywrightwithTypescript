// Login to Sauce demo
import { test, expect } from '@playwright/test'
test('Order placed e2e TestCase', async ({ page }) => {
  // Navigate to the SauceDemo login page
  await page.goto('https://www.saucedemo.com/');
  //Assertions
  await expect(page).toHaveURL('https://www.saucedemo.com/');
  await expect(page).toHaveTitle(/Swag Labs/);
  // Fill in the username and password fields using locators
  await page.getByPlaceholder('Username').clear();
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').clear();
  await page.getByPlaceholder('Password').fill('secret_sauce');
  // Click the login button
  await page.getByText('Login').click();
  // Click on back pack 'Add to cart' button
  await page.getByText('Add to cart').first().click();
  // await page.getByText('Add to cart',{exact: true});
  // Click on shopping cart
  await page.locator('.shopping_cart_link').click();
  // get description text
  await expect(page.getByText('Your Cart')).toBeVisible();
  // Checkout
  await page.getByRole('button', { name: 'Checkout' }).click();
  // get the text
  await expect(page.getByText('Checkout: Your Information')).toBeVisible();
  // Firstname 
  await page.getByRole('textbox', { name: 'First Name' }).fill('and');
  // Lastname
  await page.getByRole('textbox', { name: 'Last Name' }).fill('sf');
  // Zipcode
  await page.getByRole('textbox', { name: 'Zip/Postal Code' }).fill('sd');
  // continue
  await page.getByRole('button', { name: 'Continue' }).click();
  // get the text
  await expect(page.getByText('Checkout: Overview')).toBeVisible();
  // finish 
  await page.getByRole('button', { name: 'Finish' }).click();
  // thank for order
  await expect(page.getByText('Thank you for your order!')).toBeVisible();
  // back home
  await page.getByRole('button', { name: 'Back Home' }).click();
  // Click on 'Remove' button
  //await page.getByText('Remove').click();
  // Click on 'Ham Burger menu' button
  await page.getByText('Open Menu').click();
  // Click on 'Logout' button
  await page.getByText('logout').click();

});

// Login to Sauce demo
test('Using Navigate go back and go forward test case', async ({ page }) => {
  // Navigate to the SauceDemo login page
  // Navigate to the SauceDemo login page
  await page.goto('https://www.saucedemo.com/');
  //Assertions
  await expect(page).toHaveURL('https://www.saucedemo.com/');
  await expect(page).toHaveTitle(/Swag Labs/);
  // Fill in the username and password fields using locators
  await page.getByPlaceholder('Username').clear();
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').clear();
  await page.getByPlaceholder('Password').fill('secret_sauce');
  // Click the login button
  await page.getByText('Login').click();
  // Click on 'Ham Burger menu' button
  await page.getByText('Open Menu').click();
  // Click on 'About' button
  await page.getByText('About').click();
  // get text
  await page.getByRole('button', { name: 'Request a demo' }).innerText();
  // Navigate to back page
  await page.goBack();
  // assert text
  await expect(page).toHaveTitle(/Swag Labs/);
  // Navigate to forward page
  await page.goForward();



  // waits most used for scripts
  // await page.goto('https://www.saucedemo.com/',{waitUntil:'load'});
  // await page.waitForSelector('#login',{state:'visible'});
  // await Promise.all


});


// Login to Kapruka website
test('Using Kapruka Shopping page', async ({ page }) => {
  // Navigate to the Kapruka Shopping page
  await page.goto('https://www.kapruka.com/');
  //Assertions
  await expect(page).toHaveURL('https://www.kapruka.com/');
  //
  await page.locator('.showdesk').nth(0).click();
  const bannerText = await page.locator('.bg_img_sub_des2').nth(0).textContent();
  console.log(bannerText);
  await page.goBack();
  await page.locator('books_cat.png').nth(-1).click({ timeout: 30000 });
  const booksHeader = await page.locator('contain_block_banner lazy-load').nth(0).textContent();
  console.log(booksHeader);
  // last book
  await page.locator('.catalogueV2heading').nth(-1).click({ timeout: 30000 });
  const bookText = await page.locator('blockDelivery imgtags').innerText();
  console.log(bookText);

});


test('Dialog box', async ({ page }) => {
  // url
  await page.goto('https://artoftesting.com/samplesiteforselenium', { waitUntil: 'load' });
  // Listen for the dialog
  page.on('dialog', async (dialog) => {
    //  click generate alert box
    await page.getByRole('button', { name: 'Generate Alert Box' }).click();
    // assertions
    await expect(dialog.message()).toContain("Hi! Art Of Testing, Here!");
    // accept 
    dialog.accept();

  })

}

)


// Playwright's
// storageState feature is a mechanism for saving and reusing an authenticated browser session 
// (including cookies, localStorage, and IndexedDB) across multiple test runs. 
// This eliminates the need to perform login steps in every test, making test suites faster, more stable, and easier to maintain. 
/* Key Concepts:
    Authentication Snapshot: storageState acts like a "login snapshot," capturing the entire authentication context into a single JSON file.
    Speed & Efficiency: By bypassing repetitive login flows, tests can start directly on the pages under test, significantly reducing execution time.
    Isolation & Reusability: Playwright runs each test in an isolated browser context. The saved state is loaded into new contexts, ensuring tests are independent but start authenticated.
    Security: The generated JSON file contains sensitive information, so it must be added to .gitignore and not committed to version control.
    Multi-Role Testing: You can create separate storage state files for different user roles (e.g., admin, user) and apply the relevant state to specific test projects.  */

/* Implementation Steps:
The general workflow involves two main parts: creating the state and reusing it. 
   01. Create the Storage State:
    1. Create a setup script (e.g., auth.setup.ts) to perform the login action once.
    2. After successful login, use page.context().storageState({ path: 'playwright/.auth/user.json' }) to save the state to a file.
    3. It is recommended to store these files in a directory like playwright/.auth and add this directory to your .gitignore file.
*/

// auth.setup.ts
//import { test as setup, expect } from '@playwright/test';
/* const authFile = 'playwright/.auth/user.json';
setup('authenticate', async ({ page }) => {
  await page.goto('https://your-app.com/login');
  // Perform login actions...
  await page.getByLabel('Email').fill('user@example.com');
  await page.getByLabel('Password').fill('password');
  await page.getByRole('button', { name: 'Sign in' }).click();
  // Wait for navigation or a visible element after login
  await page.waitForURL('*dashboard'); 
  //await page.context().storageState({ path: authFile });
}); */

/* 2.Reuse the Storage State:
    In your playwright.config.ts, configure your test projects to use the saved storageState file.
    You can also set a dependency on the setup file to ensure it runs before the tests that need the state. 
 */
// playwright.config.ts
/* import { defineConfig } from '@playwright/test';
export default defineConfig({
  projects: [
    {
      name: 'setup-auth',
      testDir: './setup',
      testMatch: /.*\.setup\.ts/,
    },
    {
      name: 'authenticated-tests',
      use: {
        storageState: 'playwright/.auth/user.json', // Reuse the saved state
      },
      dependencies: ['setup-auth'], // Ensure setup runs first
    },
  ],
});
 */

// Tests in the authenticated-tests project will now start with the user already logged in, 
// allowing them to go straight to testing application features.


// test.slow() 
test('my slow test', async ({ page }) => {
  // Mark the test as slow.
  test.slow();
  await page.goto('https://playwright.dev/');
  // ... rest of the slow test actions ...
  await expect(page).toHaveTitle(/Playwright/);
});


// Login to Zig zag website
test('Using Shopping website', async ({ page }) => {
  // Navigate to the SauceDemo login page
  await page.goto('https://int.zigzag.lk/');
  //Assertions
  await expect(page).toHaveTitle(/GLOBAL ZIGZAG/);
  //await page.locator('.d-flex align-items-center').nth(1).click();
  await expect(page.locator('NEW ARRIVALS')).toBeVisible();




});















