/* Annotations:
-----------------
only,skip,fail,fixme,slow,test.describe()
*/
// test Annotations:
// test.describe -> used to group multiple test cases together in a logical block(container) 
// test.beforeEach -> Login page
// test.afterEach ->used after all actions done
// test.beforeAll -> run once before all your tests in a file
// test.afterAll -> run once after all your tests in a file
// test.only() -> run only this test
// test.skip() -> skip the test
// test.fail() -> expected to fail, if the test fails->test pass in report,if test passes->test fail
// test.slow() -> triples the default timeout duration for that test.

import { test, expect, devices } from '@playwright/test';
const iPhone = devices['iPhone 14 Pro'];
// Overrides the default configuration just for this test
// Apply test level
test.use({ ...iPhone });

test.describe('Mobile - Saucedemo test', () => {
  test('Valid Login user', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    // Click the login button
    await page.getByText('Login').click();
    // assertions 
    await expect(page).toHaveTitle(/Swag Labs/);
    // url part assertion
    await expect(page).toHaveURL(/inventory/);
    // product page assertion
    await expect(page.locator('.title')).toContainText('Products');

  });

  test('InValid Login user', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    await page.getByPlaceholder('Username').fill('locked_out_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    // Click the login button
    await page.getByText('Login').click();
    // assertions
    await expect(page.locator('.error-button')).toContainText('Sorry, this user has been locked out.');
  });

});

// test.only - Runs only this test
test('test1', async ({ page }) => {
  await page.goto('https://www.google.com/');
  await expect(page).toHaveTitle('Google');
});

//skip - Skips the test unconditionally. The test will be marked as "skipped" in the report.
test.skip('test2', async ({ page }) => {
  await page.goto('https://www.google.com/');
  await expect(page).toHaveTitle('Google');
});

//skip -Skips the test conditionally based on the browser,if the browser is Firefox.
test('test3', async ({ page, browserName }) => {
  test.skip(browserName === 'firefox'); //skip this test if the browser is Firefox
  await page.goto('https://www.google.com/');
  await expect(page).toHaveTitle('Google');
});

//fail - The test is expected to fail. Pw will error if it actually passes. 
test.fail('test4', async ({ page }) => {
  await page.goto('https://www.google.com/');
  await expect(page).toHaveTitle('Google');
});

//fixme - The test is broken or incomplete and needs to be fixed.
test.fixme('test5', async ({ page }) => {
  await page.goto('https://www.google.com/');
  //No assertion
});

//slow - marks the test as slow and triples the test timeout.
test('test6', async ({ page }) => {
  test.slow();  // triple the default timeout (default : 30 secs, after tripling: 90 secs)
  await page.goto('https://www.google.com/');
  await expect(page).toHaveTitle('Google');
});

// test.describe() allows you to organize related tests together, making it easier to manage and 
// understand your test suite.
// In this example, we have two groups of tests: Group1 and Group2, each containing two tests
//  that simply log messages to the console.

// test.describe() - groups the methods
test.describe('Group1', async () => {
  test('Test1', async () => {
    console.log(" this is Test1 ......")
  });
  test('Test2', async () => {
    console.log(" this is Test2 ......")
  });

})

test.describe('Group2', async () => {
  test('Test3', async () => {
    console.log(" this is Test3 ......")
  });
  test('Test4', async () => {
    console.log(" this is Test4 ......")
  });
})

// Tags in Playwright
/*

1. Run all smoke tests:
    npx playwright test tests/tagging.spec.ts --grep "@smoke" 

2. Run all sanity tests:
    npx playwright test tests/tagging.spec.ts --grep "@sanity" 

3. Run all regression tests:
    npx playwright test tests/tagging.spec.ts --grep "@regression"

4. Run tests which are belongs to both sanity & regression
   npx playwright test tests/tagging.spec.ts --grep "(?=.*@smoke)(?=.*@sanity)(?=.*@regression)"

(?=.*@smoke) - This is a positive lookahead that checks if the test has the '@smoke' tag.
(?=.*@sanity) - This is another positive lookahead that checks if the test has the '@sanity' tag.
(?=.*@regression) - This is a positive lookahead that checks if the test has the '@regression' tag.

(?=.*@smoke)
(?=.*@sanity)
(?=.*@regression)

(?=.*@smoke)(?=.*@sanity)
(?=.*@smoke)(?=.*@regression)
(?=.*@sanity)(?=.*@regression)

5. Run tests belongs to either sanity or regression.
    npx playwright test tests/tagging.spec.ts --grep "@sanity|@regression"

6. Run sanity tests which are not belongs to regression (special case)
    npx playwright test tests/tagging.spec.ts --grep "@sanity" --grep-invert "@regression"
    
*/
// import { test, expect } from '@playwright/test';
// @smoke, @sanity, @regression are tags used to categorize tests based on their purpose and scope.
// These tags help in organizing and running specific subsets of tests based on testing needs.
test('@sanity @regresion Check title of the home page', async ({ page }) => {
  await page.goto('https://www.google.com/');
  await expect(page).toHaveTitle('Google');
});

// test with smoke tag
test('Check address of the home page', { tag: '@smoke' }, async ({ page }) => {
  await page.goto('https://www.google.com/');
  await expect(page).toHaveTitle('Google');
});
// test with sanity tag
test('Check title of the home page', { tag: '@sanity' }, async ({ page }) => {
  await page.goto('https://www.google.com/');
  await expect(page).toHaveTitle('Google');
});
// test with regression tag
test('Check navigation to Store page', { tag: '@regression' }, async ({ page }) => {
  await page.goto('https://www.google.com/');
  await page.locator("text='Store'").click();
  await expect(page).toHaveTitle('Google Store for Google Made Devices & Accessories');
});

// test with multiple tags
test('Check top recommendations', { tag: ['@smoke', '@sanity', '@regression'] }, async ({ page }) => {
  await page.goto('https://www.google.com/');
  await page.locator("text='Store'").click();
  await expect(page.locator("text='Our Top Recommendations.'")).toHaveText('Our Top Recommendations.');
});








