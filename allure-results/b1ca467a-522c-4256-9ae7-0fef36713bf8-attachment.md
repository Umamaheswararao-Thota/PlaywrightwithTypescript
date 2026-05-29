# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: AnnotationsTags.spec.ts >> Check top recommendations
- Location: tests\AnnotationsTags.spec.ts:172:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('text=\'Store\'')

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e2]:
    - banner [ref=e3]:
      - generic "Search settings" [ref=e4]:
        - button "Main menu" [ref=e5]:
          - img [ref=e6]
      - generic [ref=e9]:
        - generic [ref=e10]: All
        - link "Images" [ref=e11]:
          - /url: https://www.google.com/webhp?sca_esv=a2dd8ae1fec179c6&output=search&tbm=isch&tbo=u&sa=X&ved=0ahUKEwi2tfL2u96UAxXFsVYBHZTbDqkQ0tQDCAUoAQ
      - link "Notifications" [ref=e14]:
        - /url: https://iga.google.com/url?url=googleapp://notification-center?min-version%3D253&ifl=https://www.google.com/search/notifications&ct=ios.now.n.we.hpsignoutinbox&utm_campaign=ios.now.n.we.hpsignoutinbox&utm_source=ios.now.n.we.hpsignoutinbox&utm_medium=ios.now.n.we.hpsignoutinbox&hl=en-IN
        - img [ref=e16]
      - generic [ref=e22]:
        - button "Google apps" [ref=e26] [cursor=pointer]:
          - img [ref=e27]
        - link "Sign in" [ref=e30]:
          - /url: https://accounts.google.com/ServiceLogin?hl=en&passive=true&continue=https://www.google.com/%3Fnoiga%3D1&ec=GAZAmgQ
    - generic [ref=e31]:
      - generic [ref=e33]:
        - link "Men's IPL 2026 Playoffs" [ref=e34]:
          - /url: /search?q=The+humidity+during+the+evening+games+has+been+wild.+Does+that+actually+make+the+ball+harder+to+grip+for+the+spinners,+or+are+the+pacers+struggling+more+with+the+wet+ball?&udm=50&oi=ddle&noiga=1&ct=517217739&peek_pws=0&aep=84&ictx=1&sa=X&ved=0ahUKEwi2tfL2u96UAxXFsVYBHZTbDqkQPQgO
          - img "Men's IPL 2026 Playoffs" [ref=e35]
        - generic:
          - button "Share":
            - img [ref=e40]
      - generic [ref=e42]:
        - search [ref=e44]:
          - generic [ref=e47]:
            - button "Google Search" [ref=e48]:
              - img [ref=e51]
            - combobox [ref=e53]:
              - textbox "Google Search" [ref=e54]:
                - /placeholder: ""
            - generic [ref=e55]:
              - link "Search with AI" [ref=e56] [cursor=pointer]:
                - img [ref=e58]
              - button "Search by voice" [ref=e60] [cursor=pointer]:
                - img "Search by voice" [ref=e61]
              - link "Search using your camera or photos" [ref=e64] [cursor=pointer]:
                - /url: https://search.app.goo.gl/?ofl=https%3A%2F%2Flens.google&al=googleapp%3A%2F%2Flens%3Flens_data%3DKAw&apn=com.google.android.googlequicksearchbox&amv=301103376&isi=284815942&ius=googleapp&ibi=com.google.GoogleMobile&link=https%3A%2F%2Fgoo.gl%2Fiosgoogleapp%2Fdefault%3Furl%3Dgoogleapp%253A%252F%252Flens%253Fmin-version%253D180%2526lens_data%253DKAw&ifl=https%3A%2F%2Fapps.apple.com%2Fus%2Fapp%2Fgoogle%2Fid284815942%3Fppid%3D1ac8cc35-d99c-4a1d-b909-321c8968cc74%26pt%3D9008%26mt%3D8%26ct%3D4740761-oo-lens-sb-bar-lens-cam%26UTM_campaign%3Dgoogle_search_mweb&efr=1&ct=4740761-oo-lens-sb-bar-lens-cam&utm_campaign=4740761-oo-lens-sb-bar-lens-cam&utm_source=google_search_mweb&utm_medium=owned&pt=9008&mt=8
                - img [ref=e65]
        - generic [ref=e67]:
          - link "The Arts & Technology Lab is open! Explore now" [ref=e76] [cursor=pointer]
          - generic [ref=e78]:
            - generic [ref=e79]: "Google offered in:"
            - generic [ref=e80]:
              - link "हिन्दी" [ref=e81]:
                - /url: https://www.google.com/setprefs?sig=0_2ZY_4aWe5NZVrNTpV9Z8uuiLego%3D&hl=hi&source=homepage&sa=X&ved=0ahUKEwi2tfL2u96UAxXFsVYBHZTbDqkQ2ZgBCC8
              - link "বাংলা" [ref=e82]:
                - /url: https://www.google.com/setprefs?sig=0_2ZY_4aWe5NZVrNTpV9Z8uuiLego%3D&hl=bn&source=homepage&sa=X&ved=0ahUKEwi2tfL2u96UAxXFsVYBHZTbDqkQ2ZgBCDA
              - link "తెలుగు" [ref=e83]:
                - /url: https://www.google.com/setprefs?sig=0_2ZY_4aWe5NZVrNTpV9Z8uuiLego%3D&hl=te&source=homepage&sa=X&ved=0ahUKEwi2tfL2u96UAxXFsVYBHZTbDqkQ2ZgBCDE
              - link "मराठी" [ref=e84]:
                - /url: https://www.google.com/setprefs?sig=0_2ZY_4aWe5NZVrNTpV9Z8uuiLego%3D&hl=mr&source=homepage&sa=X&ved=0ahUKEwi2tfL2u96UAxXFsVYBHZTbDqkQ2ZgBCDI
              - link "தமிழ்" [ref=e85]:
                - /url: https://www.google.com/setprefs?sig=0_2ZY_4aWe5NZVrNTpV9Z8uuiLego%3D&hl=ta&source=homepage&sa=X&ved=0ahUKEwi2tfL2u96UAxXFsVYBHZTbDqkQ2ZgBCDM
              - link "ગુજરાતી" [ref=e86]:
                - /url: https://www.google.com/setprefs?sig=0_2ZY_4aWe5NZVrNTpV9Z8uuiLego%3D&hl=gu&source=homepage&sa=X&ved=0ahUKEwi2tfL2u96UAxXFsVYBHZTbDqkQ2ZgBCDQ
              - link "ಕನ್ನಡ" [ref=e87]:
                - /url: https://www.google.com/setprefs?sig=0_2ZY_4aWe5NZVrNTpV9Z8uuiLego%3D&hl=kn&source=homepage&sa=X&ved=0ahUKEwi2tfL2u96UAxXFsVYBHZTbDqkQ2ZgBCDU
              - link "മലയാളം" [ref=e88]:
                - /url: https://www.google.com/setprefs?sig=0_2ZY_4aWe5NZVrNTpV9Z8uuiLego%3D&hl=ml&source=homepage&sa=X&ved=0ahUKEwi2tfL2u96UAxXFsVYBHZTbDqkQ2ZgBCDY
              - link "ਪੰਜਾਬੀ" [ref=e89]:
                - /url: https://www.google.com/setprefs?sig=0_2ZY_4aWe5NZVrNTpV9Z8uuiLego%3D&hl=pa&source=homepage&sa=X&ved=0ahUKEwi2tfL2u96UAxXFsVYBHZTbDqkQ2ZgBCDc
        - generic [ref=e91]:
          - generic [ref=e92]:
            - heading "Trending searches" [level=1] [ref=e93]
            - button "More options" [ref=e96] [cursor=pointer]:
              - img [ref=e99]
          - list [ref=e101]:
            - link "kerala sslc result 2026 kerala" [ref=e102]:
              - link "kerala sslc result 2026 kerala" [ref=e103]:
                - /url: /search?q=kerala%20sslc%20result%202026%20kerala&oq&ved=0ahUKEwi2tfL2u96UAxXFsVYBHZTbDqkQ470GCD0&sclient=mweb-insp&gs_lp=Egltd2ViLWluc3AqDwgAEAAYAxjqAhiPARiWBDINEAAYAxjqAhiPARiWBDINEAAYAxjqAhiPARiWBDINEAAYAxjqAhiPARiWBDINEAAYAxjqAhiPARiWBDINEAAYAxjqAhiPARiWBDINEAAYAxjqAhiPARiWBDINEAAYAxjqAhiPARiWBLgBGZgDtQuyBgYQZxhnKAE&gs_ss=1
                - img [ref=e105]
                - generic [ref=e108]: kerala sslc result 2026 kerala
            - link "el nino forecast" [ref=e109]:
              - link "el nino forecast" [ref=e110]:
                - /url: /search?q=el%20nino%20forecast&oq&ved=0ahUKEwi2tfL2u96UAxXFsVYBHZTbDqkQ470GCD0&sclient=mweb-insp&gs_lp=Egltd2ViLWluc3AqDwgBEAAYAxjqAhiPARiWBDINEAAYAxjqAhiPARiWBDINEAAYAxjqAhiPARiWBDINEAAYAxjqAhiPARiWBDINEAAYAxjqAhiPARiWBDINEAAYAxjqAhiPARiWBDINEAAYAxjqAhiPARiWBDINEAAYAxjqAhiPARiWBLgBGZgDtQuyBgYQZxhnKAE&gs_ss=1
                - img [ref=e112]
                - generic [ref=e115]: el nino forecast
            - link "ankur warikoo course business closure" [ref=e116]:
              - link "ankur warikoo course business closure" [ref=e117]:
                - /url: /search?q=ankur%20warikoo%20course%20business%20closure&oq&ved=0ahUKEwi2tfL2u96UAxXFsVYBHZTbDqkQ470GCD0&sclient=mweb-insp&gs_lp=Egltd2ViLWluc3AqDwgCEAAYAxjqAhiPARiWBDINEAAYAxjqAhiPARiWBDINEAAYAxjqAhiPARiWBDINEAAYAxjqAhiPARiWBDINEAAYAxjqAhiPARiWBDINEAAYAxjqAhiPARiWBDINEAAYAxjqAhiPARiWBDINEAAYAxjqAhiPARiWBLgBGZgDtQuyBgYQZxhnKAE&gs_ss=1
                - img [ref=e119]
                - generic [ref=e122]: ankur warikoo course business closure
            - link "karuppu movie review" [ref=e123]:
              - link "karuppu movie review" [ref=e124]:
                - /url: /search?q=karuppu%20movie%20review&oq&ved=0ahUKEwi2tfL2u96UAxXFsVYBHZTbDqkQ470GCD0&sclient=mweb-insp&gs_lp=Egltd2ViLWluc3AqDwgDEAAYAxjqAhiPARiWBDINEAAYAxjqAhiPARiWBDINEAAYAxjqAhiPARiWBDINEAAYAxjqAhiPARiWBDINEAAYAxjqAhiPARiWBDINEAAYAxjqAhiPARiWBDINEAAYAxjqAhiPARiWBDINEAAYAxjqAhiPARiWBLgBGZgDtQuyBgYQZxhnKAE&gs_ss=1
                - img [ref=e126]
                - generic [ref=e129]: karuppu movie review
            - link "apple iphone 18 pro max" [ref=e130]:
              - link "apple iphone 18 pro max" [ref=e131]:
                - /url: /search?q=apple%20iphone%2018%20pro%20max&oq&ved=0ahUKEwi2tfL2u96UAxXFsVYBHZTbDqkQ470GCD0&sclient=mweb-insp&gs_lp=Egltd2ViLWluc3AqDwgEEAAYAxjqAhiPARiWBDINEAAYAxjqAhiPARiWBDINEAAYAxjqAhiPARiWBDINEAAYAxjqAhiPARiWBDINEAAYAxjqAhiPARiWBDINEAAYAxjqAhiPARiWBDINEAAYAxjqAhiPARiWBDINEAAYAxjqAhiPARiWBLgBGZgDtQuyBgYQZxhnKAE&gs_ss=1
                - img [ref=e133]
                - generic [ref=e136]: apple iphone 18 pro max
            - link "petrol diesel price hike" [ref=e137]:
              - link "petrol diesel price hike" [ref=e138]:
                - /url: /search?q=petrol%20diesel%20price%20hike&oq&ved=0ahUKEwi2tfL2u96UAxXFsVYBHZTbDqkQ470GCD0&sclient=mweb-insp&gs_lp=Egltd2ViLWluc3AqDwgFEAAYAxjqAhiPARiWBDINEAAYAxjqAhiPARiWBDINEAAYAxjqAhiPARiWBDINEAAYAxjqAhiPARiWBDINEAAYAxjqAhiPARiWBDINEAAYAxjqAhiPARiWBDINEAAYAxjqAhiPARiWBDINEAAYAxjqAhiPARiWBLgBGZgDtQuyBgYQZxhnKAE&gs_ss=1
                - img [ref=e140]
                - generic [ref=e143]: petrol diesel price hike
            - link "join indian army agniveer admit card" [ref=e144]:
              - link "join indian army agniveer admit card" [ref=e145]:
                - /url: /search?q=join%20indian%20army%20agniveer%20admit%20card&oq&ved=0ahUKEwi2tfL2u96UAxXFsVYBHZTbDqkQ470GCD0&sclient=mweb-insp&gs_lp=Egltd2ViLWluc3AqDwgGEAAYAxjqAhiPARiWBDINEAAYAxjqAhiPARiWBDINEAAYAxjqAhiPARiWBDINEAAYAxjqAhiPARiWBDINEAAYAxjqAhiPARiWBDINEAAYAxjqAhiPARiWBDINEAAYAxjqAhiPARiWBDINEAAYAxjqAhiPARiWBLgBGZgDtQuyBgYQZxhnKAE&gs_ss=1
                - img [ref=e147]
                - generic [ref=e150]: join indian army agniveer admit card
    - generic [ref=e153]:
      - generic [ref=e155]: India
      - generic [ref=e156]:
        - 'link "Dark theme: off" [ref=e157]':
          - /url: "#"
        - button "Settings" [ref=e161]
        - link "Privacy" [ref=e162]:
          - /url: https://policies.google.com/privacy?hl=en-IN&fg=1
        - link "Terms" [ref=e163]:
          - /url: https://policies.google.com/terms?hl=en-IN&fg=1
  - generic [ref=e165]:
    - link "Advertising" [ref=e166]:
      - /url: https://www.google.com/intl/en_in/ads/?subid=ww-ww-et-g-awa-a-g_hpafoot1_1!o2&utm_source=google.com&utm_medium=referral&utm_campaign=google_hpafooter&fg=1
    - link "Business" [ref=e167]:
      - /url: https://www.google.com/services/?subid=ww-ww-et-g-awa-a-g_hpbfoot1_1!o2&utm_source=google.com&utm_medium=referral&utm_campaign=google_hpbfooter&fg=1
    - link "About" [ref=e168]:
      - /url: https://about.google/?utm_source=google-IN&utm_medium=referral&utm_campaign=hp-footer&fg=1
```

# Test source

```ts
  74  | 
  75  | //fixme - The test is broken or incomplete and needs to be fixed.
  76  | test.fixme('test5', async ({ page }) => {
  77  |   await page.goto('https://www.google.com/');
  78  |   //No assertion
  79  | });
  80  | 
  81  | //slow - marks the test as slow and triples the test timeout.
  82  | test('test6', async ({ page }) => {
  83  |   test.slow();  // triple the default timeout (default : 30 secs, after tripling: 90 secs)
  84  |   await page.goto('https://www.google.com/');
  85  |   await expect(page).toHaveTitle('Google');
  86  | });
  87  | 
  88  | // test.describe() allows you to organize related tests together, making it easier to manage and 
  89  | // understand your test suite.
  90  | // In this example, we have two groups of tests: Group1 and Group2, each containing two tests
  91  | //  that simply log messages to the console.
  92  | 
  93  | // test.describe() - groups the methods
  94  | test.describe('Group1', async () => {
  95  |   test('Test1', async () => {
  96  |     console.log(" this is Test1 ......")
  97  |   });
  98  |   test('Test2', async () => {
  99  |     console.log(" this is Test2 ......")
  100 |   });
  101 | 
  102 | })
  103 | 
  104 | test.describe('Group2', async () => {
  105 |   test('Test3', async () => {
  106 |     console.log(" this is Test3 ......")
  107 |   });
  108 |   test('Test4', async () => {
  109 |     console.log(" this is Test4 ......")
  110 |   });
  111 | })
  112 | 
  113 | // Tags in Playwright
  114 | /*
  115 | 
  116 | 1. Run all smoke tests:
  117 |     npx playwright test tests/tagging.spec.ts --grep "@smoke" 
  118 | 
  119 | 2. Run all sanity tests:
  120 |     npx playwright test tests/tagging.spec.ts --grep "@sanity" 
  121 | 
  122 | 3. Run all regression tests:
  123 |     npx playwright test tests/tagging.spec.ts --grep "@regression"
  124 | 
  125 | 4. Run tests which are belongs to both sanity & regression
  126 | npx playwright test tests/tagging.spec.ts --grep "(?=.*@smoke)(?=.*@sanity)(?=.*@regression)"
  127 | 
  128 | (?=.*@smoke) - This is a positive lookahead that checks if the test has the @smoke tag.
  129 | (?=.*@sanity) - This is another positive lookahead that checks if the test has the @sanity tag.
  130 | (?=.*@regression) - This is a positive lookahead that checks if the test has the @regression tag.
  131 | 
  132 | (?=.*@smoke)
  133 | (?=.*@sanity)
  134 | (?=.*@regression)
  135 | 
  136 | (?=.*@smoke)(?=.*@sanity)
  137 | (?=.*@smoke)(?=.*@regression)
  138 | (?=.*@sanity)(?=.*@regression)
  139 | 
  140 | 5. Run tests belongs to either sanity or regression.
  141 |     npx playwright test tests/tagging.spec.ts --grep "@sanity|@regression"
  142 | 
  143 | 6. Run sanity tests which are not belongs to regression (special case)
  144 |     npx playwright test tests/tagging.spec.ts --grep "@sanity" --grep-invert "@regression"
  145 |     
  146 | */
  147 | // import { test, expect } from '@playwright/test';
  148 | /*
  149 | test('@sanity @regresion Check title of the home page', async ({ page }) => {
  150 |   await page.goto('https://www.google.com/');
  151 |   await expect(page).toHaveTitle('Google');
  152 | });
  153 | */
  154 | // test with smoke tag
  155 | test('Check address of the home page', { tag: '@smoke' }, async ({ page }) => {
  156 |   await page.goto('https://www.google.com/');
  157 |   await expect(page).toHaveTitle('Google');
  158 | });
  159 | // test with sanity tag
  160 | test('Check title of the home page', { tag: '@sanity' }, async ({ page }) => {
  161 |   await page.goto('https://www.google.com/');
  162 |   await expect(page).toHaveTitle('Google');
  163 | });
  164 | // test with regression tag
  165 | test('Check navigation to Store page', { tag: '@regression' }, async ({ page }) => {
  166 |   await page.goto('https://www.google.com/');
  167 |   await page.locator("text='Store'").click();
  168 |   await expect(page).toHaveTitle('Google Store for Google Made Devices & Accessories');
  169 | });
  170 | 
  171 | // test with multiple tags
  172 | test('Check top recommendations', { tag: ['@smoke', '@sanity', '@regression'] }, async ({ page }) => {
  173 |   await page.goto('https://www.google.com/');
> 174 |   await page.locator("text='Store'").click();
      |                                      ^ Error: locator.click: Test timeout of 30000ms exceeded.
  175 |   await expect(page.locator("text='Our Top Recommendations.'")).toHaveText('Our Top Recommendations.');
  176 | });
  177 | 
  178 | 
  179 | 
  180 | 
  181 | 
  182 | 
  183 | 
  184 | 
  185 | 
```