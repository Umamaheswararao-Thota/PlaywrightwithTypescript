
/*
CSS (Cascading Style Sheets): html + js+ css
2 types of css locators:
1) absolute CSS locator
2) relative CSS locators

tag with id         tag#id    or      #id
tag with class      tag.class   or    .class
tag with any other attribute  tag[attribute=value]  or    [attribute=value]
tag with class and attribute  tag.class[attribute=value]  or  .class[attribute=value]

page.locator(css/xpath)

*/

import { test, expect, Locator } from "@playwright/test"

test("Verify CSS Locators", async ({ page }) => {

    await page.goto("https://demowebshop.tricentis.com/");

    // tag#id

    //const searchbox:Locator= page.locator("input#small-searchterms");
    //await searchbox.fill("T-Shirts");

    //await expect(page.locator("input#small-searchterms")).toBeVisible();
    //await page.locator("input#small-searchterms").fill("T-Shirts");
    //await page.locator("#small-searchterms").fill("T-Shirts");

    //tag.class

    //await page.locator("input.search-box-text").fill("T-Shirts");
    //await page.locator(".search-box-text").fill("T-Shirts");

    //tag[attribute=value]
    //await page.locator("input[name=q]").fill("T-Shirts");
    //await page.locator("[name=q]").fill("T-Shirts");

    //tag.class[attribute=value]
    //await page.locator("input.search-box-text[value='Search store']").fill("T-Shirts");
    await page.locator(".search-box-text[value='Search store']").fill("T-Shirts");

    await page.waitForTimeout(5000);

    /*the locator.filter() method allows you to refine a set of matched elements by applying specific criteria. 
      This is particularly useful when dealing with lists, tables,or repeated components where you need to 
      target a specific instance based on its content or internal structure. 
     Core Filtering Options: */
      // The filter() method accepts an object with the following optional properties: 
      /* hasText: Filters for elements that contain specific text (string or regular expression) 
                anywhere inside them, including child elements.
      hasNotText: Filters for elements that do not contain the specified text.
      has: Filters for elements that contain a descendant matching a specific Locator.
      hasNot: Filters for elements that do not have a descendant matching the provided locator.
      visible: Limits the selection to only elements that are currently visible on the page 
               (introduced in recent updates).  */

      // Examples in TypeScript
      // 1. Filter by Text
      // Find a specific row in a list or table that contains a unique identifier:
      // Finds a list item containing the text "Product ABC"
      const product = page.getByRole('listitem').filter({ hasText: 'Product ABC' });
      await product.click();

      // 2. Filter by Child Element (has)
      // Target a container (like a card or row) based on a specific element inside it:
      // Find the table row that has a "Delete" button inside it
      const rowToDelete = page.getByRole('row').filter({
            has: page.getByRole('button', { name: 'Delete' })
      });

      // 3. Chaining Multiple Filters
      // You can chain filters to narrow down complex results: 
      const specificRow = page.getByRole('row')
            .filter({ hasText: 'Status: Shipped' })
            .filter({ has: page.getByRole('link', { name: 'Details' }) });

      // 4. Filter by Visibility
      // Only interact with elements that are visible to the user: 
      // Useful for dealing with hidden overlays or mobile/desktop toggles
      const visibleButton = page.getByRole('button', { name: 'Submit' }).filter({ visible: true });

      // Best Practices:
      /* Prefer User-Facing Locators: Use filter() in combination with page.getByRole() or page.getByText()
                                   to keep tests resilient and accessible.
      Avoid CSS/XPath if possible: While you can filter raw locators, using the built-in Playwright 
                                   Locators is more stable.
      Use for Scoped Actions: Filtering is ideal for performing actions on a child element within 
                              a filtered parent, ensuring you don't accidentally click the wrong "Edit" 
                              or "Delete" button in a list. 
   */
});


// CSS (Cascading Style Sheets) is a language used to describe the presentation of a document 
// written in HTML or XML.
// CSS selectors are patterns used to select and style elements on a web page based on their 
// attributes, relationships, and positions in the DOM (Document Object Model).
 // import { test, expect } from '@playwright/test'

test('Exploring CSS Selectors', async ({ page }) => {
    // Navigate to the SauceDemo login page
    await page.goto('https://www.makemytrip.com/');
    //await page.pause();
    // :visible --> match elements visible on a page 
    // page.locator('css=attr').action
    await page.locator('css=button').click();
    await page.locator('css=button:visible').first().click();

    //:has-text -> matches elements contains specific text(case-insensitive,trims whitespaces,substring)
    await page.locator('css=button:visible').locator('font:has-text("Flight Tracker")').click();

    //:text-is ->smallest element with exact text,requires full string,case sensitive&trims white spaces
    await page.locator('css=button:visible').locator('font:text-is("Flight Tracker")').click();

    //:text -> (case-insensitive, trims whitespaces, substring)
    await page.locator('css=button:visible').locator('font:text("Flight")').click();

    // :has -> matches elements that contain a descendent
    await page.locator('css=button:visible').locator('button:has(div.fisWidgetContent)').click();

    // :is -> matches elements that match any provided selectors
    await page.locator('css=button:visible').locator(':is(font:text("Flight"),span:text("Flight"))').click();

    // :nth-match -> matches the nth element (0-indexed) among those matching selector
    await page.locator('.DocSearch-Hit-Container').nth(0).click();
    await page.getByText('Installation').nth(-1).textContent();
    await page.locator('css=button:visible').first().click();
    // first(),last(),    
    /*  nth(0) selects the first element.
     nth(1) selects the second element.
     nth(-1) selects the last element.
     nth(-2) selects the second to last element. */

});