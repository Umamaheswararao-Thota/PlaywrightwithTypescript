// This test verifies the CPU load of the Chrome process in a dynamic table on a webpage.
//  It navigates to the specified URL, locates the dynamic table, and retrieves the CPU load 
// value for the Chrome process. The test then compares this value with the one displayed in 
// a yellow label on the page and asserts that they match. Finally, it logs the results and waits 
// for a short period before ending the test.
import { test, expect, Locator } from '@playwright/test';

test("Verify Chrome CPU load in dynamic table", async ({ page }) => {

    await page.goto("https://practice.expandtesting.com/dynamic-table");

    const table: Locator = page.locator("table.table tbody");
    await expect(table).toBeVisible();

    //Select all the rows, then find number of rows
    const rows: Locator[] = await table.locator("tr").all();
    console.log("Number of rows in a table:", rows.length);
    expect(rows).toHaveLength(4);

    //Step 1: For Chrome process get value of CPU load.
    // Read each row o check Chrome presence

    let cpuLoad = '';

    for (const row of rows) {
        const processName: string = await row.locator("td").nth(0).innerText();
        if (processName === "Chrome") {
            //(OR) cpuLoad=await row.locator("td",{hasText:'%'}).innerText();
            cpuLoad = await row.locator('td:has-text("%")').innerText(); 
            console.log("CPU Load of Chrome:", cpuLoad); //2.9%
            break;
        }
    }

    //Step2: Compare it with value in the yellow label.
    let yellowboxtext: string = await page.locator("#chrome-cpu").innerText();
    console.log("Chrome CPU load from yellow box:", yellowboxtext);

    if (yellowboxtext.includes(cpuLoad)) {
        console.log("CPU load of Chrome is equal.");
    } else {
        console.log("CPU load of Chrome is Not equal.");
    }

    expect(yellowboxtext).toContain(cpuLoad);

    // await page.waitForTimeout(5000);

})

// Pagination table 
test("Read data from all the table pages", async ({ page }) => {

    await page.goto("https://datatables.net/examples/basic_init/zero_configuration.html");

    let hasmorepages = true;

    while (hasmorepages) {
        const rows = await page.locator("#example tbody tr").all();
        for (let row of rows) {
            console.log(await row.innerText());
        }
        await page.waitForTimeout(2000);
        //button[aria-label='Next']
        //button[aria-controls='example']:has-text("›")
        //button[aria-controls='example']:nth-child(9)

        const nextButton: Locator = page.locator("button[aria-label='Next']");
        const isDisabled = await nextButton.getAttribute('class'); // dt-paging-button disabled next

        if (isDisabled?.includes('disabled')) {
            hasmorepages = false;
        }
        else {
            await nextButton.click()
        }
    }

});


test("Filter the rows and check the rows count", async ({ page }) => {

    await page.goto("https://datatables.net/examples/basic_init/zero_configuration.html");

    const dropdown: Locator = page.locator("#dt-length-0");
    await dropdown.selectOption({ label: '25' });

    //Appraoch 1
    const rows = await page.locator("#example tbody tr").all();
    expect(rows.length).toBe(25); //assertion

    //Appraoch2
    const rows2 = page.locator("#example tbody tr");
    await expect(rows2).toHaveCount(25);
})

test("Search for specific data in a table", async ({ page }) => {

    await page.goto("https://datatables.net/examples/basic_init/zero_configuration.html");

    const searchbox: Locator = page.locator('#dt-search-0');
    await searchbox.fill('Paul Byrd');

    await page.waitForTimeout(5000);
    const rows = await page.locator("#example tbody tr").all();

    if (rows.length >= 1) {
        let matchFound = false;
        for (let row of rows) {
            const text = await row.innerText();
            if (text.includes('Paul Byrd')) {
                console.log("Record exist- found");
                matchFound = true;
                break;
            }

        }
        //expect(matchFound).toBe(true);
        expect(matchFound).toBeTruthy();
    }
    else {
        console.log("No Rows found with search text")
    }


})

// Static Web table 
test("Static web table", async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/")
    const table: Locator = page.locator("table[name='BookTable'] tbody");
    await expect(table).toBeVisible();

    //1) count number of rows in a table
    const rows: Locator = table.locator("tr"); //returns all the rows including header
    await expect(rows).toHaveCount(7);  //7  //approach 1
    const rowCount: number = await rows.count();
    console.log("Number of rows in a table: ", rowCount);
    expect(rowCount).toBe(7); // appraoch 2

    //2) count number of headers/columns
    //const  columns:Locator= page.locator("table[name='BookTable'] tbody tr th");
    const columns: Locator = rows.locator("th");
    await expect(columns).toHaveCount(4); //4  appraoch 1
    const columnCount: number = await columns.count();
    console.log("number of columns/headers: ", columnCount);
    expect(columnCount).toBe(4); // appraoch 2

    // 3) Read all data from 2nd row (index 2 means 3rd row including header)
    const secondRowCells: Locator = rows.nth(2).locator('td');
    const secondRowTexts: string[] = await secondRowCells.allInnerTexts();
    console.log("2nd Row data: ", secondRowTexts); //[ 'Learn Java', 'Mukesh', 'Java', '500' ]
    await expect(secondRowCells).toHaveText(['Learn Java', 'Mukesh', 'Java', '500']); //assertion
    console.log("printing 2nd row data......")
    for (let text of secondRowTexts) {
        console.log(text);
    }

    // 4) Read all data from the table (excluding header)
    console.log('Printing all Table Data.......');
    const allRowData = await rows.all();  // get all row locators   //all() returns array of locators
    console.log("BookName   Author  subject   price");
    for (let row of allRowData.slice(1))   // slice(1) --> skip header row 
    {
        const cols = await row.locator('td').allInnerTexts();
        console.log(cols.join('\t'));
    }

    // 5) Print book names where author is Mukesh
    console.log("Books written by Mukesh.......")
    const mukeshBooks: string[] = [];
    for (let row of allRowData.slice(1))   // slice(1) --> skip header row 
    {
        //const cells=await row.locator('td').allInnerTexts();
        //const authorName=cells[1];
        //const bookName=cells[0];

        // You can use below 2 statements instead of using above 3 statements to get authorName & Book Name
        const authorName = await row.locator('td').nth(1).innerText(); // Capture Author name 
        const bookName = await row.locator('td').nth(0).innerText(); // Capture Book name 
        if (authorName === 'Mukesh') {
            console.log(`${authorName} \t ${bookName}`)
            mukeshBooks.push(bookName);
        }

    }
    expect(mukeshBooks).toHaveLength(2); //Assertion

    // 6) Calculate total price of all books
    let totalPrice: number = 0;
    for (let row of allRowData.slice(1))   // slice(1) --> skip header row 
    {
        //const cells:string[]=await row.locator('td').allInnerTexts();// captured all the td's from row
        //const price=cells[3]; // capture price from 3th index

        const price = await row.locator('td').nth(3).innerText(); // You can use single statement instead of using above 2 statements to get price
        totalPrice = totalPrice + parseInt(price);
    }
    console.log("Total price: ", totalPrice)
    expect(totalPrice).toBe(7100); //Assertion

});