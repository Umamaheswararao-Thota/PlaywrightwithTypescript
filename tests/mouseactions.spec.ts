// This file various mouse actions using Playwright, including mouse hover, right click,
//  double click, and drag and drop.
// The tests navigate to different webpages, perform the specified mouse actions on targeted elements,
//  and include assertions where applicable to verify the expected outcomes.

import { test, expect } from '@playwright/test';
// Mouse Actions
test('Mouse hover', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/');
    const pointme = page.locator('.dropbtn');
    await pointme.hover();
    const laptops = page.locator('.dropdown-content a:nth-child(2)');
    await laptops.hover();
    await page.waitForTimeout(5000);

})

test('Right click', async ({ page }) => {
    await page.goto('http://swisnl.github.io/jQuery-contextMenu/demo.html');
    const button = page.locator('span.context-menu-one');
    await button.click({ button: 'right' });  // this will perform the right click action
    await page.waitForTimeout(5000);

})

test('Left click', async ({ page }) => {
    await page.goto('http://swisnl.github.io/jQuery-contextMenu/demo.html');
    const button = page.locator('span.context-menu-one');
    await button.click({ button: 'left' });  // this will perform the left click action
    await page.waitForTimeout(5000);

})

test('Middle click', async ({ page }) => {
    await page.goto('http://swisnl.github.io/jQuery-contextMenu/demo.html');
    const button = page.locator('span.context-menu-one');
    await button.click({ button: 'middle' });  // this will perform the middle click action
    await page.waitForTimeout(5000);

})

test('Double click', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/');
    const btncopy = page.locator("button[ondblclick='myFunction1()']");
    await btncopy.dblclick();  // performs teh double click action
    const field2 = page.locator('#field2');
    expect(field2).toHaveValue('Hello World!');
    await page.waitForTimeout(5000);

})

test('Drag and drop', async ({ page }) => {
    await page.goto('http://www.dhtmlgoodies.com/scripts/drag-drop-custom/demo-drag-drop-3.html#google_vignette');
    const rome = page.locator("#box6");
    const italy = page.locator("#box106");
    //Appraoch 1:  mouse hover and drag manually
    await rome.hover();
    await page.mouse.down();
    await italy.hover();
    await page.mouse.up();

    //Appraoch 2:  mouse hover and drag manually
    const washington = page.locator('#box3');
    const usa = page.locator('#box103');
    await washington.dragTo(usa); // this wil perform drag and drop action
    await page.waitForTimeout(5000);

    // Mouse Click Actions:
    // Generic click
    await page.getByRole('button').click();

    // Double click
    await page.getByText('Item').dblclick();

    // Right click
    await page.getByText('Item').click({ button: 'right' });

    // Shift + click
    await page.getByText('Item').click({ modifiers: ['Shift'] });

    // Ctrl + click on Windows and Linux
    // Meta + click on macOS
    await page.getByText('Item').click({ modifiers: ['ControlOrMeta'] });

    // Hover over element
    await page.getByText('Item').hover();

    // Click the top left corner
    await page.getByText('Item').click({ position: { x: 0, y: 0 } });

    // Type characters:
    // Type into the field character by character, 
    // as if it was a user with a real keyboard with 'locator.pressSequentially().'
    // Press keys one by one:
    await page.locator('#area').pressSequentially('Hello World!');

    // Keys and shortcuts:
    // Hit Enter
    await page.getByText('Submit').press('Enter');

    // Dispatch Control+Right
    await page.getByRole('textbox').press('Control+ArrowRight');

    // Press $ sign on keyboard
    await page.getByRole('textbox').press('$');











})

