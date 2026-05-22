// page.getByRole() to locate by explicit and implicit accessibility attributes.

import {test,expect} from '@playwright/test'

test('Using getByRole', async ({page}) => {
    // Navigate to the SauceDemo login page
    await page.goto('https://www.saucedemo.com/');
     //Assertions
     await expect(page).toHaveURL('https://www.saucedemo.com/');
     //await expect(page).toHaveTitle(/Swag Labs/);
    // Username 
    await page.getByRole('textbox',{name:'Username'}).fill('standard_user');
    // Password
    await page.getByRole('textbox',{name:'Password'}).fill('secret_sauce');
    // Expects page to have a Button with the name of Login.
    await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
    //Login
    await page.getByRole('button',{name:'Login'}).click();
    // Burger menu
    await page.getByRole('button',{name:'Open Menu'}).click();
    // Logout
    await page.getByRole('link',{name:'Logout'}).click();
   });

  
 // page.getByPlaceholder()  ---> to locate an input by placeholder.
  test('Using getByPlaceholder', async ({page}) => {
    // Navigate to the SauceDemo login page
    await page.goto('https://www.saucedemo.com/');
     //Assertions
     await expect(page).toHaveURL('https://www.saucedemo.com/');
    // Username 
    await page.getByPlaceholder('Username').fill('standard_user');
    // Password
    await page.getByPlaceholder('Password').fill('secret_sauce');
    //Login
    await page.locator('#login-button').click();

}
)

// page.getByLabel()  ---> to locate a form control by associated label's text.
test('Using getByLabel', async ({page}) => {
    // Navigate to the Salesforce login page
    await page.goto('https://login.salesforce.com/?locale=in');
    // Username 
    await page.getByLabel('Username').fill('Admin');
    //password
    await page.getByLabel('Password').fill('Admin@123');
     // Login - #id , .class
    //await page.locator('#Login').click();
     // Login - tag[attribute="value"]
     await page.locator('input[id=Login]').click();
     // error text
     const errorText=await expect (page.locator('#error')).toContainText('Error: Please check your username and password.');
     console.log(errorText);

   }
)

// page.getByAltText()   ---> to locate an element, usually image, by its text alternative.
test('Using getByAltText', async ({page}) => {
    // Navigate to the SauceDemo login page
    await page.goto('https://www.saucedemo.com/');
    // Username 
    await page.locator('#user-name').fill('standard_user');
    // Password
    await page.locator('#password').fill('secret_sauce');
    //Login
    await page.locator('#login-button').click();
    // 'Swag Labs' title text
    await expect(page.getByAltText('Sauce Labs Backpack')).toBeVisible();
    // 'Products' title text
    await expect(page.getByAltText('Sauce Labs Bike Light')).toBeVisible();
    
 }
)

// page.getByText()   ---> to locate by text content.
test('Using getByText', async ({page}) => {
    // Navigate to the SauceDemo login page
    await page.goto('https://www.saucedemo.com/');
    // Username 
    await page.locator('#user-name').fill('standard_user');
    // Password
    await page.locator('#password').fill('secret_sauce');
    //Login
    await page.locator('input[id=login-button]').click();
    //await page.getByText('.submit-button btn_action').click();
    // Sauce Labs Backpack text
    await page.getByText('Sauce Labs Backpack').textContent();

  }
)

// page.getByTitle()  ---> to locate an element by its title attribute.
test('Using getByTitle', async ({page}) => {
    // Navigate to the SauceDemo login page
    await page.goto('https://www.saucedemo.com/');
    // Username 
    await page.locator('#user-name').fill('standard_user');
    // Password
    await page.locator('#password').fill('secret_sauce');
    //Login
    await page.locator('#login-button').click();
    // 'Swag Labs' title text
    const swagLabsText=await page.getByText('Swag Labs').textContent();
    console.log(swagLabsText);
    // 'Products' title text
    await page.getByText('Products').textContent();

}
)

// page.getByTestId() ---> to locate an element based on 
// its 'data-testid' attribute (other attributes can be configured).
test('Using getByTestId', async ({page}) => {
    // Navigate to the Playwright dev page
    await page.goto('https://playwright.dev/docs/locators#locate-by-label');
    //ssert url
    await expect(page).toHaveURL('https://playwright.dev/docs/locators#locate-by-label');
    // data-testid
    const tcd= await page.getByTestId('directions').textContent(); //innertext
    console.log(tcd);
    // data-testid
    const tca= await page.getByTestId('apple').textContent();
    console.log(tca);
   
 }
)







