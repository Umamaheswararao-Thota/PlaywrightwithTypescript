// CSS (Cascading Style Sheets) is a language used to describe the presentation of a document 
// written in HTML or XML.
// CSS selectors are patterns used to select and style elements on a web page based on their 
// attributes, relationships, and positions in the DOM (Document Object Model).
import { test, expect } from '@playwright/test'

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










}
)