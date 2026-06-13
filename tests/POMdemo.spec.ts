/* Page Object Model (POM) in Playwright:

'Page Object Model (POM)' is a design pattern in test automation that helps in creating maintainable, 
reusable, and readable test code by separating the test logic from the UI interactions.
Each web page is represented as a class.
The elements on the page are represented as variables.
The actions on the elements (like click, fill, etc.) are written as methods. */

/* Why Use POM in Playwright?
Code reusability: Page functions can be reused across test files.
Easy maintenance: If UI changes, only the corresponding page file needs an update.
Better readability: Clear separation of test logic and page structure.
Scalability: Ideal for large-scale projects with many test cases. */

// src/pages/BasePage.ts
import  { Page, Locator, expect } from '@playwright/test';

export abstract class BasePage {
  protected page: Page;

  constructor(page: Page) { this.page = page; }

  async waitForPageLoad(urlPattern?: RegExp) {
    await this.page.waitForLoadState('networkidle');
    if (urlPattern) await expect(this.page).toHaveURL(urlPattern);
  }

  async safeClick(locator: Locator) {
    await locator.waitFor({ state: 'visible' });
    await locator.click();
  }

  async fillField(locator: Locator, value: string) {
    await locator.clear();
    await locator.fill(value);
  }

  async getText(locator: Locator): Promise<string> {
    await locator.waitFor({ state: 'visible' });
    return (await locator.textContent())?.trim() ?? '';
  }

  async isVisible(locator: Locator): Promise<boolean> {
    try {
      await locator.waitFor({ state: 'visible', timeout: 5000 });
      return true;
    } catch { return false; }
  }
}

/* Best Practices for TypeScript:
1. Keep Assertions in Tests: Page objects should generally handle interactions, while assertions 
   remain in the test logic to keep objects general-purpose.
2. Use Fixtures: Playwright allow you to define page objects as fixtures, which automatically 
   handles initialization and cleanup for every test.
3. Atomic Actions: Each method in a page object should perform one logical task 
   (e.g., fillEmail vs loginAndVerifySettings) to remain modular.
4. Type Safety: Leverage TypeScript's interfaces and types to ensure locators and method parameters 
    are correctly handled during development. 
 */
