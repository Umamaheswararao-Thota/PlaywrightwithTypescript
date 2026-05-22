/*
Most of the time, Playwright will automatically scroll for you before doing any actions. 
Therefore, you do not need to scroll explicitly.

*/
import { test, expect } from '@playwright/test';

test('Scrolling to footer', async ({ page }) => {
  await page.goto('https://demowebshop.tricentis.com/');
  //Footer element - automatically scrolled before doing any action
  const footerText: string = await page.locator('.footer-disclaimer').innerText(); //Automatic scrolling
  console.log("Footer text captured:", footerText);

});

test('Scrolling inside dropdrown', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');

  await page.locator("#comboBox").click();
  const option = page.locator('#dropdown div:nth-child(100)');
  console.log("Option captured from Dropdown:", await option.innerText());
  await option.click();

});

test('Scrolling inside the table', async ({ page }) => {
  await page.goto('https://datatables.net/examples/basic_init/scroll_xy.html');

  const name = await page.locator('tbody tr:nth-child(10) td:nth-child(2)').innerText(); //Automatic scrolling - vertical
  console.log("Last Name from 10th Row & 2nd Column :", name); //Kelly

  const email = await page.locator('tbody tr:nth-child(10) td:nth-child(9)').innerText(); //Automatic scrolling - Horizantal
  console.log("Email from 10th Row & 9th Column :", email); //c.kelly@datatables.net

});

test('Infinite scroll on booksbykilo.in', async ({ page }) => {
  await page.goto('https://www.booksbykilo.in/new-books?pricerange=201to500');

  test.slow(); // Set timeout for a single test Easy way to triple the default timeout 
                // i.e. 30 secs(30000  ms)
  //test.setTimeout(80000); // 8 secs //Set timeout for a single test

  let previousHeight = 0;

  while (true) {
    // Scroll to the bottom
    /*await page.evaluate(() => {
      window.scrollTo(0, document.body.scrollHeight);
    });
    */   //OR
    await page.keyboard.press('End'); // This will also scroll to the bottom

    // Wait for new content to load
    await page.waitForTimeout(2000);

    // Get current scroll height
    const currentHeight = await page.evaluate(() => {
      return document.body.scrollHeight;
    });

    console.log("==============================")
    console.log(`Previous height: ${previousHeight}`);
    console.log(`Current height: ${currentHeight}`);

    // Check if end of page is reached
    if (currentHeight === previousHeight) {
      break;
    }

    previousHeight = currentHeight;
  }

  console.log('Reached end of page.');
});

test('Find A Book in the page', async ({ page }) => {
  await page.goto('https://www.booksbykilo.in/new-books?pricerange=201to500');

  test.slow(); // Set timeout for a single test Easy way to triple the default timeout i.e. 30 secs(30000  ms)
  //test.setTimeout(80000); // 8 secs //Set timeout for a single test

  let bookFound = false;
  let previousHeight = 0;

  while (true) {

    // Get all book titles currently loaded on the page
    const titles = await page.locator('#productsDiv h3').allTextContents();

    // Check if the target book is in the list
    if (titles.includes('The Blue Eye')) {
      console.log('Book Found!');
      bookFound = true;
      expect(bookFound).toBeTruthy();
      break;
    }

    // Scroll to the bottom
    await page.evaluate(() => {
      window.scrollTo(0, document.body.scrollHeight);
    });

    // Wait for new content to load
    await page.waitForTimeout(2000);

    // Get current scroll height
    const currentHeight = await page.evaluate(() => {
      return document.body.scrollHeight;
    });

    console.log("==============================")
    console.log(`Previous height: ${previousHeight}`);
    console.log(`Current height: ${currentHeight}`);

    // Check if end of page is reached
    if (currentHeight === previousHeight) {
      break;
    }

    previousHeight = currentHeight;
  }

  console.log('*********  Reached end of page  ********');

  if (!bookFound) {
    console.log('Book Not Found!');
  }


});