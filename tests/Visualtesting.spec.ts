// Visual Testing(Comparisons):

/* Playwright Test includes the ability to produce and visually compare screenshots using On 
       first execution,Playwright test will generate reference screenshots. 
       Subsequent runs will compare against the reference. */

import { test, expect } from '@playwright/test';

test('Example test', async ({ page }) => {
  await page.goto('https://playwright.dev');
  await expect(page).toHaveScreenshot();
});

// Updating screenshots:
/* Sometimes you need to update the reference screenshot, for example when the page has changed. 
Do this with the */

// npx playwright test --update-snapshots

// Options:
// maxDiffPixels:
// Playwright Test uses the pixelmatch library. You can pass various options to modify its behavior:

/* test('example test', async ({ page }) => {
  await page.goto('https://playwright.dev');
  await expect(page).toHaveScreenshot({ maxDiffPixels: 100 });
}); */

/* If you'd like to share the default value among all the tests in the project,
 you can specify it in the playwright config, either globally or per project: */

import { defineConfig } from '@playwright/test';
export default defineConfig({
  expect: {
    toHaveScreenshot: { maxDiffPixels: 100 },
  },
});

// toHaveScreenshot
test('Homepage visual test', async ({ page }) => {
  await page.goto('https://example.com');
  await expect(page).toHaveScreenshot();
});

// stylePath:

/* You can apply a custom stylesheet to your page while taking screenshot. 
This allows filtering out dynamic or volatile elements, hence improving the screenshot determinism. */

/* iframe {
  visibility: hidden;
}
 */

/* test('example test', async ({ page }) => {
  await page.goto('https://playwright.dev');
  await expect(page).toHaveScreenshot({ stylePath: path.join(__dirname, 'screenshot.css') });
});
 */

/* If you'd like to share the default value among all the tests in the project, 
you can specify it in the playwright config, either globally or per project: */

/* import { defineConfig } from '@playwright/test';
export default defineConfig({
  expect: {
    toHaveScreenshot: {
      stylePath: './screenshot.css'
    },
  },
}); */

/* Non-image snapshots:

Apart from screenshots, you can use expect(value).toMatchSnapshot(snapshotName) to compare text/arbitrary binary data. 
Playwright Test auto-detects the content type and uses the appropriate comparison algorithm.

Here we compare text content against the reference. */

/* test('example test', async ({ page }) => {
  await page.goto('https://playwright.dev');
  expect(await page.textContent('.hero__title')).toMatchSnapshot('hero.txt');
}); */

/* Snapshots are stored next to the test file, in a separate directory. For example,
 my.spec.ts file will produce and store snapshots in the my.spec.ts-snapshots directory. 
You should commit this directory to your version control (e.g. git), and review any changes to it. */


