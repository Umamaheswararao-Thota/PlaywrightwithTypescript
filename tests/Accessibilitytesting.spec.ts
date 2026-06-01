// Accessibility testing in Playwright with axe-core:

// 1) Playwright can be used to test your application for many types of accessibility issues.
/* Examples:
   1. Missing or Improper ALT Text for Images
   2. Poor Color Contrast
   3. Missing Form Labels
   4. Keyboard Navigation Issues

2.Every website should follow WCAG guidelines.
    - Web Content Accessibility Guidelines (WCAG) 

3.Install @axe-core/playwright: 
    npm install @axe-core/playwright

https://www.npmjs.com/package/@axe-core/playwright

*/
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test("accessibility test", async ({ page }, testInfo) => {
    //await page.goto('https://demowebshop.tricentis.com/');
    await page.goto('https://www.w3.org/');

    //1) Scanning detect all types of WCAG violations:
    //const accessibilityScanResults=await new AxeBuilder({page}).analyze();
    //expect(accessibilityScanResults.violations).toEqual([]);
    // expect(accessibilityScanResults.violations.length).toEqual(0);

    //2) Scanning for few WCAG violations:
    //const accessibilityScanResults=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();

    //3) Scanning for fe WCAG violations with rules:
    /* const accessibilityScanResults = await new AxeBuilder({ page }).disableRules(['duplicate-id']).analyze();
    await testInfo.attach('accessibility results', {
        body: JSON.stringify(accessibilityScanResults, null, 2),
        // 'accessibilityScanResults' → the object/array being converted to JSON
        // 'null' → no custom filtering or transformation
        // '2' → indent the output with 2 spaces for readability
        contentType: 'application/json'
    }); 

    console.log("Number of violations:====>", accessibilityScanResults.violations.length);
    expect(accessibilityScanResults.violations.length).toEqual(0);*/
});

/* 4. Reporting and Continuous Integration:
    HTML Reports: For more readable results, you can use the axe-html-reporter 
                  to generate visual summaries of violations.
    CI/CD Pipeline: Accessibility tests are typically lightweight (200–500ms per scan) 
    and should be run as a "quality gate" on every pull request to catch regressions early. 

5. Limitations and Best Practices:
  Coverage: Automated tools like axe-core typically catch between 30% to 57% of accessibility issues.
  Manual Testing:Crucial aspects like keyboard focus order, screen reader intuitiveness, and logical 
    navigation still require manual assessment using tools like Accessibility Insights for Web.
  Timing: Use page.waitForLoadState('networkidle') or specific locators to ensure the page is 
            fully rendered before running a scan. */