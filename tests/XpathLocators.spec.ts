
// Xpath Locators
import { test, expect, Locator } from '@playwright/test';

test('XPath Demo in Playwright', async ({ page }) => {

  // Launch the URL and maximize window
  await page.goto('https://demowebshop.tricentis.com/');

  // 1. Absolute XPath (Full XPath) - Not recomended
  const logo: Locator = page.locator('//html/body/div[4]/div[1]/div[1]/div[1]/a/img');
  await expect(logo).toBeVisible();  // Expect the logo to be visible

  // 2. Relative XPath (Partial XPath)
  const relativeLogo: Locator = page.locator('//img[@alt="Tricentis Demo Web Shop"]');
  await expect(relativeLogo).toBeVisible(); // Expect the logo to be visible

  // 3. XPath with contains() 
  // Matches with multipe elements
  let products: Locator = page.locator('//h2//a[contains(@href,"computer")]');
  const productsCount: number = await products.count(); //Returns number of computer-related products 
  // Expect the number of computer-related products to be greater than '0'
  expect(productsCount).toBeGreaterThan(0);
  //console.log(await products.textContent()); //Error: strict mode violation: 
  console.log("First Computer product: ", await products.first().textContent());
  console.log("N-th Computer product: ", await products.nth(1).textContent());
  // getting all the matched products in to an array
  let productTitles: string[] = await products.allTextContents();
  console.log("All computer related product names:", productTitles);
  // for loop
  for (let pt of productTitles)  // Printing product using loop
  {
    console.log(pt);
  }

  // 4. XPath with starts-with():
  // Matches with multipe elements
  const buildingProducts: Locator = page.locator('//h2//a[starts-with(@href,"/build")]');
  const count = await buildingProducts.count();
  // Expect the number of build products to be greater than 0
  expect(count).toBeGreaterThan(0);

  // 5. XPath with text():
  const registerLink: Locator = page.locator('//a[text()="Register"]');
  await expect(registerLink).toBeVisible(); // Expect the register link to be visible

  // 6. XPath with last():
  const googlePlusLinkText: string = await page.locator('//div[@class="column follow-us"]//li[last()]').innerText();
  expect(googlePlusLinkText).toBe('Google+');  // Expect the last social media link to be "Google+"

  // 7. XPath with position():
  const twitterText: string = await page.locator('//div[@class="column follow-us"]//li[position()=2]').innerText();
  expect(twitterText).toBe('Twitter'); // Expect the second social media link to be "Twitter"

});

test("XPath Axes demo", async ({ page }) => {

  await page.goto("https://www.w3schools.com/html/html_tables.asp");

  // 1. self axis - Select <td> element that contains "Germany"
  const germanyCell: Locator = page.locator("//td[text()='Germany']/self::td");
  await expect(germanyCell).toHaveText('Germany');

  // 2. parent axis - Get parent <tr> of the "Germany" cell
  const parentRow: Locator = page.locator("//td[text()='Germany']/parent::tr");
  await expect(parentRow).toContainText("Maria Anders");
  //await expect(parentRow).toContainText("Alfreds Futterkiste Maria Anders Germany"); //working
  //console.log(await parentRow.textContent())

  // 3. child axis - Get all <td> children of the second <tr> in the table
  // returns multiple elements( td's)
  const secondRowCells: Locator = page.locator("//table[@id='customers']//tr[2]/child::td");
  await expect(secondRowCells).toHaveCount(3);

  // 4. ancestor axis - Get ancestor <table> of the "Germany" cell
  const table: Locator = page.locator("//td[text()='Germany']/ancestor::table");
  await expect(table).toHaveAttribute('id', 'customers');

  // 5. descendant axis - Get all <td> elements under the table
  const allTds: Locator = page.locator("//table[@id='customers']/descendant::td");
  await expect(allTds).toHaveCount(18);

  // 6. following axis - Get the <td> that comes after "Germany" in document order
  const followingCell: Locator = page.locator("//td[normalize-space()='Germany']/following::td[1]");
  await expect(followingCell).toHaveText("Centro comercial Moctezuma");

  // 7. following-sibling axis - Get <td>s to the right of "Germany"
  //const rightsiblings:Locator=page.locator("//td[normalize-space()='Germany']/following-sibling::td");
  //await expect(rightsiblings).toHaveCount(0);
  const rightsiblings: Locator = page.locator("//td[normalize-space()='Maria Anders']/following-sibling::td");
  await expect(rightsiblings).toHaveCount(1);

  // 8. preceding axis - Get the <td> just before "Germany"
  const precedingCell: Locator = page.locator("//td[text()='Germany']/preceding::td[1]");
  await expect(precedingCell).toHaveText("Maria Anders");

  // 9. preceding-sibling axis - Get <td>s to the left of "Germany"
  const leftSiblings: Locator = page.locator("//td[text()='Germany']/preceding-sibling::td");
  await expect(leftSiblings).toHaveCount(2);
  await expect(leftSiblings.nth(0)).toHaveText("Alfreds Futterkiste");
  await expect(leftSiblings.nth(1)).toHaveText("Maria Anders");

});