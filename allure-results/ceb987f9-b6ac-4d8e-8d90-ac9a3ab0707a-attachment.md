# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: CssSelectors.spec.ts >> Verify CSS Locators
- Location: tests\CssSelectors.spec.ts:19:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByRole('listitem').filter({ hasText: 'Product ABC' })

```

# Page snapshot

```yaml
- generic [ref=e2]:
  - generic [ref=e3]:
    - generic [ref=e4]:
      - link "Tricentis Demo Web Shop" [ref=e6] [cursor=pointer]:
        - /url: /
        - img "Tricentis Demo Web Shop" [ref=e7]
      - list [ref=e10]:
        - listitem [ref=e11]:
          - link "Register" [ref=e12] [cursor=pointer]:
            - /url: /register
        - listitem [ref=e13]:
          - link "Log in" [ref=e14] [cursor=pointer]:
            - /url: /login
        - listitem [ref=e15]:
          - link "Shopping cart (0)" [ref=e16] [cursor=pointer]:
            - /url: /cart
            - generic [ref=e17]: Shopping cart
            - generic [ref=e18]: (0)
        - listitem [ref=e19]:
          - link "Wishlist (0)" [ref=e20] [cursor=pointer]:
            - /url: /wishlist
            - generic [ref=e21]: Wishlist
            - generic [ref=e22]: (0)
      - generic [ref=e24]:
        - status [ref=e25]: No search results.
        - textbox [active] [ref=e26]: T-Shirts
        - button "Search" [ref=e27] [cursor=pointer]
    - list [ref=e29]:
      - listitem [ref=e30]:
        - link "Books" [ref=e31] [cursor=pointer]:
          - /url: /books
      - listitem [ref=e32]:
        - link "Computers" [ref=e33] [cursor=pointer]:
          - /url: /computers
      - listitem [ref=e34]:
        - link "Electronics" [ref=e35] [cursor=pointer]:
          - /url: /electronics
      - listitem [ref=e36]:
        - link "Apparel & Shoes" [ref=e37] [cursor=pointer]:
          - /url: /apparel-shoes
      - listitem [ref=e38]:
        - link "Digital downloads" [ref=e39] [cursor=pointer]:
          - /url: /digital-downloads
      - listitem [ref=e40]:
        - link "Jewelry" [ref=e41] [cursor=pointer]:
          - /url: /jewelry
      - listitem [ref=e42]:
        - link "Gift Cards" [ref=e43] [cursor=pointer]:
          - /url: /gift-cards
    - generic:
      - generic [ref=e44]:
        - generic [ref=e45]:
          - strong [ref=e47]: Categories
          - list [ref=e49]:
            - listitem [ref=e50]:
              - link "Books" [ref=e51] [cursor=pointer]:
                - /url: /books
            - listitem [ref=e52]:
              - link "Computers" [ref=e53] [cursor=pointer]:
                - /url: /computers
            - listitem [ref=e54]:
              - link "Electronics" [ref=e55] [cursor=pointer]:
                - /url: /electronics
            - listitem [ref=e56]:
              - link "Apparel & Shoes" [ref=e57] [cursor=pointer]:
                - /url: /apparel-shoes
            - listitem [ref=e58]:
              - link "Digital downloads" [ref=e59] [cursor=pointer]:
                - /url: /digital-downloads
            - listitem [ref=e60]:
              - link "Jewelry" [ref=e61] [cursor=pointer]:
                - /url: /jewelry
            - listitem [ref=e62]:
              - link "Gift Cards" [ref=e63] [cursor=pointer]:
                - /url: /gift-cards
        - generic [ref=e64]:
          - strong [ref=e66]: Manufacturers
          - list [ref=e68]:
            - listitem [ref=e69]:
              - link "Tricentis" [ref=e70] [cursor=pointer]:
                - /url: /tricentis
        - generic [ref=e71]:
          - strong [ref=e73]: Popular tags
          - generic [ref=e74]:
            - list [ref=e76]:
              - listitem [ref=e77]:
                - link "apparel" [ref=e78] [cursor=pointer]:
                  - /url: /producttag/4/apparel
              - listitem [ref=e79]:
                - link "awesome" [ref=e80] [cursor=pointer]:
                  - /url: /producttag/8/awesome
              - listitem [ref=e81]:
                - link "book" [ref=e82] [cursor=pointer]:
                  - /url: /producttag/10/book
              - listitem [ref=e83]:
                - link "camera" [ref=e84] [cursor=pointer]:
                  - /url: /producttag/13/camera
              - listitem [ref=e85]:
                - link "cell" [ref=e86] [cursor=pointer]:
                  - /url: /producttag/12/cell
              - listitem [ref=e87]:
                - link "compact" [ref=e88] [cursor=pointer]:
                  - /url: /producttag/9/compact
              - listitem [ref=e89]:
                - link "computer" [ref=e90] [cursor=pointer]:
                  - /url: /producttag/6/computer
              - listitem [ref=e91]:
                - link "cool" [ref=e92] [cursor=pointer]:
                  - /url: /producttag/3/cool
              - listitem [ref=e93]:
                - link "digital" [ref=e94] [cursor=pointer]:
                  - /url: /producttag/16/digital
              - listitem [ref=e95]:
                - link "jeans" [ref=e96] [cursor=pointer]:
                  - /url: /producttag/14/jeans
              - listitem [ref=e97]:
                - link "jewelry" [ref=e98] [cursor=pointer]:
                  - /url: /producttag/11/jewelry
              - listitem [ref=e99]:
                - link "nice" [ref=e100] [cursor=pointer]:
                  - /url: /producttag/1/nice
              - listitem [ref=e101]:
                - link "shirt" [ref=e102] [cursor=pointer]:
                  - /url: /producttag/5/shirt
              - listitem [ref=e103]:
                - link "shoes" [ref=e104] [cursor=pointer]:
                  - /url: /producttag/7/shoes
              - listitem [ref=e105]:
                - link "TCP" [ref=e106] [cursor=pointer]:
                  - /url: /producttag/19/tcp
            - link "View all" [ref=e108] [cursor=pointer]:
              - /url: /producttag/all
      - generic [ref=e109]:
        - generic [ref=e110]:
          - strong [ref=e112]: Newsletter
          - generic [ref=e114]:
            - text: "Sign up for our newsletter:"
            - textbox [ref=e116]
            - button "Subscribe" [ref=e118] [cursor=pointer]
        - generic [ref=e119]:
          - strong [ref=e121]: Community poll
          - generic [ref=e123]:
            - strong [ref=e124]: Do you like nopCommerce?
            - list [ref=e125]:
              - listitem [ref=e126]:
                - radio "Excellent" [ref=e127]
                - text: Excellent
              - listitem [ref=e128]:
                - radio "Good" [ref=e129]
                - text: Good
              - listitem [ref=e130]:
                - radio "Poor" [ref=e131]
                - text: Poor
              - listitem [ref=e132]:
                - radio "Very bad" [ref=e133]
                - text: Very bad
            - button "Vote" [ref=e135] [cursor=pointer]
      - generic [ref=e138]:
        - generic [ref=e139]:
          - generic [ref=e140]:
            - link [ref=e141] [cursor=pointer]:
              - /url: https://www.tricentis.com/speed/
            - link [ref=e142] [cursor=pointer]:
              - /url: https://academy.tricentis.com
            - img [ref=e143]
            - generic [ref=e144]: Tricentis Academy
            - generic:
              - generic [ref=e145] [cursor=pointer]: Prev
              - generic [ref=e146] [cursor=pointer]: Next
            - img [ref=e148]
            - img [ref=e150]
            - img [ref=e152]
            - img [ref=e154]
            - img [ref=e156]
            - img [ref=e158]
            - img [ref=e160]
            - img [ref=e162]
            - img [ref=e164]
            - img [ref=e166]
            - img [ref=e168]
            - img [ref=e170]
            - img [ref=e172]
            - img [ref=e174]
            - img [ref=e176]
          - generic [ref=e177]:
            - generic [ref=e178] [cursor=pointer]: "1"
            - generic [ref=e179] [cursor=pointer]: "2"
        - generic [ref=e180]:
          - heading "Welcome to our store" [level=2] [ref=e182]
          - generic [ref=e183]:
            - paragraph [ref=e184]: Welcome to the new Tricentis store!
            - paragraph [ref=e185]: Feel free to shop around and explore everything.
        - generic [ref=e186]:
          - strong [ref=e188]: Featured products
          - generic [ref=e190]:
            - link "Picture of $25 Virtual Gift Card" [ref=e192] [cursor=pointer]:
              - /url: /25-virtual-gift-card
              - img "Picture of $25 Virtual Gift Card" [ref=e193]
            - generic [ref=e194]:
              - heading "$25 Virtual Gift Card" [level=2] [ref=e195]:
                - link "$25 Virtual Gift Card" [ref=e196] [cursor=pointer]:
                  - /url: /25-virtual-gift-card
              - generic "824 review(s)" [ref=e197]
              - generic [ref=e200]:
                - generic [ref=e202]: "25.00"
                - button "Add to cart" [ref=e204] [cursor=pointer]
          - generic [ref=e206]:
            - link "Picture of 14.1-inch Laptop" [ref=e208] [cursor=pointer]:
              - /url: /141-inch-laptop
              - img "Picture of 14.1-inch Laptop" [ref=e209]
            - generic [ref=e210]:
              - heading "14.1-inch Laptop" [level=2] [ref=e211]:
                - link "14.1-inch Laptop" [ref=e212] [cursor=pointer]:
                  - /url: /141-inch-laptop
              - generic "1645 review(s)" [ref=e213]
              - generic [ref=e216]:
                - generic [ref=e218]: "1590.00"
                - button "Add to cart" [ref=e220] [cursor=pointer]
          - generic [ref=e222]:
            - link "Picture of Build your own cheap computer" [ref=e224] [cursor=pointer]:
              - /url: /build-your-cheap-own-computer
              - img "Picture of Build your own cheap computer" [ref=e225]
            - generic [ref=e226]:
              - heading "Build your own cheap computer" [level=2] [ref=e227]:
                - link "Build your own cheap computer" [ref=e228] [cursor=pointer]:
                  - /url: /build-your-cheap-own-computer
              - generic "841 review(s)" [ref=e229]
              - generic [ref=e232]:
                - generic [ref=e234]: "800.00"
                - button "Add to cart" [ref=e236] [cursor=pointer]
          - generic [ref=e238]:
            - link "Picture of Build your own computer" [ref=e240] [cursor=pointer]:
              - /url: /build-your-own-computer
              - img "Picture of Build your own computer" [ref=e241]
            - generic [ref=e242]:
              - heading "Build your own computer" [level=2] [ref=e243]:
                - link "Build your own computer" [ref=e244] [cursor=pointer]:
                  - /url: /build-your-own-computer
              - generic "378 review(s)" [ref=e245]
              - generic [ref=e248]:
                - generic [ref=e250]: "1200.00"
                - button "Add to cart" [ref=e252] [cursor=pointer]
          - generic [ref=e254]:
            - link "Picture of Build your own expensive computer" [ref=e256] [cursor=pointer]:
              - /url: /build-your-own-expensive-computer-2
              - img "Picture of Build your own expensive computer" [ref=e257]
            - generic [ref=e258]:
              - heading "Build your own expensive computer" [level=2] [ref=e259]:
                - link "Build your own expensive computer" [ref=e260] [cursor=pointer]:
                  - /url: /build-your-own-expensive-computer-2
              - generic "428 review(s)" [ref=e261]
              - generic [ref=e264]:
                - generic [ref=e266]: "1800.00"
                - button "Add to cart" [ref=e268] [cursor=pointer]
          - generic [ref=e270]:
            - link "Picture of Simple Computer" [ref=e272] [cursor=pointer]:
              - /url: /simple-computer
              - img "Picture of Simple Computer" [ref=e273]
            - generic [ref=e274]:
              - heading "Simple Computer" [level=2] [ref=e275]:
                - link "Simple Computer" [ref=e276] [cursor=pointer]:
                  - /url: /simple-computer
              - generic "395 review(s)" [ref=e277]
              - generic [ref=e280]:
                - generic [ref=e282]: "800.00"
                - button "Add to cart" [ref=e284] [cursor=pointer]
  - generic [ref=e285]:
    - generic [ref=e286]:
      - generic [ref=e287]:
        - heading "Information" [level=3] [ref=e288]
        - list [ref=e289]:
          - listitem [ref=e290]:
            - link "Sitemap" [ref=e291] [cursor=pointer]:
              - /url: /sitemap
          - listitem [ref=e292]:
            - link "Shipping & Returns" [ref=e293] [cursor=pointer]:
              - /url: /shipping-returns
          - listitem [ref=e294]:
            - link "Privacy Notice" [ref=e295] [cursor=pointer]:
              - /url: /privacy-policy
          - listitem [ref=e296]:
            - link "Conditions of Use" [ref=e297] [cursor=pointer]:
              - /url: /conditions-of-use
          - listitem [ref=e298]:
            - link "About us" [ref=e299] [cursor=pointer]:
              - /url: /about-us
          - listitem [ref=e300]:
            - link "Contact us" [ref=e301] [cursor=pointer]:
              - /url: /contactus
      - generic [ref=e302]:
        - heading "Customer service" [level=3] [ref=e303]
        - list [ref=e304]:
          - listitem [ref=e305]:
            - link "Search" [ref=e306] [cursor=pointer]:
              - /url: /search
          - listitem [ref=e307]:
            - link "News" [ref=e308] [cursor=pointer]:
              - /url: /news
          - listitem [ref=e309]:
            - link "Blog" [ref=e310] [cursor=pointer]:
              - /url: /blog
          - listitem [ref=e311]:
            - link "Recently viewed products" [ref=e312] [cursor=pointer]:
              - /url: /recentlyviewedproducts
          - listitem [ref=e313]:
            - link "Compare products list" [ref=e314] [cursor=pointer]:
              - /url: /compareproducts
          - listitem [ref=e315]:
            - link "New products" [ref=e316] [cursor=pointer]:
              - /url: /newproducts
      - generic [ref=e317]:
        - heading "My account" [level=3] [ref=e318]
        - list [ref=e319]:
          - listitem [ref=e320]:
            - link "My account" [ref=e321] [cursor=pointer]:
              - /url: /customer/info
          - listitem [ref=e322]:
            - link "Orders" [ref=e323] [cursor=pointer]:
              - /url: /customer/orders
          - listitem [ref=e324]:
            - link "Addresses" [ref=e325] [cursor=pointer]:
              - /url: /customer/addresses
          - listitem [ref=e326]:
            - link "Shopping cart" [ref=e327] [cursor=pointer]:
              - /url: /cart
          - listitem [ref=e328]:
            - link "Wishlist" [ref=e329] [cursor=pointer]:
              - /url: /wishlist
      - generic [ref=e330]:
        - heading "Follow us" [level=3] [ref=e331]
        - list [ref=e332]:
          - listitem [ref=e333]:
            - link "Facebook" [ref=e334] [cursor=pointer]:
              - /url: http://www.facebook.com/nopCommerce
          - listitem [ref=e335]:
            - link "Twitter" [ref=e336] [cursor=pointer]:
              - /url: https://twitter.com/nopCommerce
          - listitem [ref=e337]:
            - link "RSS" [ref=e338] [cursor=pointer]:
              - /url: /news/rss/1
          - listitem [ref=e339]:
            - link "YouTube" [ref=e340] [cursor=pointer]:
              - /url: http://www.youtube.com/user/nopCommerce
          - listitem [ref=e341]:
            - link "Google+" [ref=e342] [cursor=pointer]:
              - /url: https://plus.google.com/+nopcommerce
    - generic [ref=e343]:
      - text: Powered by
      - link "nopCommerce" [ref=e344] [cursor=pointer]:
        - /url: http://www.nopcommerce.com/
    - generic [ref=e345]: Copyright © 2026 Tricentis Demo Web Shop. All rights reserved.
```

# Test source

```ts
  1   | 
  2   | /*
  3   | CSS (Cascading Style Sheets): html + js+ css
  4   | 2 types of css locators:
  5   | 1) absolute CSS locator
  6   | 2) relative CSS locators
  7   | 
  8   | tag with id         tag#id    or      #id
  9   | tag with class      tag.class   or    .class
  10  | tag with any other attribute  tag[attribute=value]  or    [attribute=value]
  11  | tag with class and attribute  tag.class[attribute=value]  or  .class[attribute=value]
  12  | 
  13  | page.locator(css/xpath)
  14  | 
  15  | */
  16  | 
  17  | import { test, expect, Locator } from "@playwright/test"
  18  | 
  19  | test("Verify CSS Locators", async ({ page }) => {
  20  | 
  21  |     await page.goto("https://demowebshop.tricentis.com/");
  22  | 
  23  |     // tag#id
  24  | 
  25  |     //const searchbox:Locator= page.locator("input#small-searchterms");
  26  |     //await searchbox.fill("T-Shirts");
  27  | 
  28  |     //await expect(page.locator("input#small-searchterms")).toBeVisible();
  29  |     //await page.locator("input#small-searchterms").fill("T-Shirts");
  30  |     //await page.locator("#small-searchterms").fill("T-Shirts");
  31  | 
  32  |     //tag.class
  33  | 
  34  |     //await page.locator("input.search-box-text").fill("T-Shirts");
  35  |     //await page.locator(".search-box-text").fill("T-Shirts");
  36  | 
  37  |     //tag[attribute=value]
  38  |     //await page.locator("input[name=q]").fill("T-Shirts");
  39  |     //await page.locator("[name=q]").fill("T-Shirts");
  40  | 
  41  |     //tag.class[attribute=value]
  42  |     //await page.locator("input.search-box-text[value='Search store']").fill("T-Shirts");
  43  |     await page.locator(".search-box-text[value='Search store']").fill("T-Shirts");
  44  | 
  45  |     await page.waitForTimeout(5000);
  46  | 
  47  |     /*the locator.filter() method allows you to refine a set of matched elements by applying specific criteria. 
  48  |       This is particularly useful when dealing with lists, tables,or repeated components where you need to 
  49  |       target a specific instance based on its content or internal structure. 
  50  |      Core Filtering Options: */
  51  |       // The filter() method accepts an object with the following optional properties: 
  52  |       /* hasText: Filters for elements that contain specific text (string or regular expression) 
  53  |                 anywhere inside them, including child elements.
  54  |       hasNotText: Filters for elements that do not contain the specified text.
  55  |       has: Filters for elements that contain a descendant matching a specific Locator.
  56  |       hasNot: Filters for elements that do not have a descendant matching the provided locator.
  57  |       visible: Limits the selection to only elements that are currently visible on the page 
  58  |                (introduced in recent updates).  */
  59  | 
  60  |       // Examples in TypeScript
  61  |       // 1. Filter by Text
  62  |       // Find a specific row in a list or table that contains a unique identifier:
  63  |       // Finds a list item containing the text "Product ABC"
  64  |       const product = page.getByRole('listitem').filter({ hasText: 'Product ABC' });
> 65  |       await product.click();
      |                     ^ Error: locator.click: Test timeout of 30000ms exceeded.
  66  | 
  67  |       // 2. Filter by Child Element (has)
  68  |       // Target a container (like a card or row) based on a specific element inside it:
  69  |       // Find the table row that has a "Delete" button inside it
  70  |       const rowToDelete = page.getByRole('row').filter({
  71  |             has: page.getByRole('button', { name: 'Delete' })
  72  |       });
  73  | 
  74  |       // 3. Chaining Multiple Filters
  75  |       // You can chain filters to narrow down complex results: 
  76  |       const specificRow = page.getByRole('row')
  77  |             .filter({ hasText: 'Status: Shipped' })
  78  |             .filter({ has: page.getByRole('link', { name: 'Details' }) });
  79  | 
  80  |       // 4. Filter by Visibility
  81  |       // Only interact with elements that are visible to the user: 
  82  |       // Useful for dealing with hidden overlays or mobile/desktop toggles
  83  |       const visibleButton = page.getByRole('button', { name: 'Submit' }).filter({ visible: true });
  84  | 
  85  |       // Best Practices:
  86  |       /* Prefer User-Facing Locators: Use filter() in combination with page.getByRole() or page.getByText()
  87  |                                    to keep tests resilient and accessible.
  88  |       Avoid CSS/XPath if possible: While you can filter raw locators, using the built-in Playwright 
  89  |                                    Locators is more stable.
  90  |       Use for Scoped Actions: Filtering is ideal for performing actions on a child element within 
  91  |                               a filtered parent, ensuring you don't accidentally click the wrong "Edit" 
  92  |                               or "Delete" button in a list. 
  93  |    */
  94  | });
  95  | 
  96  | 
  97  | // CSS (Cascading Style Sheets) is a language used to describe the presentation of a document 
  98  | // written in HTML or XML.
  99  | // CSS selectors are patterns used to select and style elements on a web page based on their 
  100 | // attributes, relationships, and positions in the DOM (Document Object Model).
  101 |  // import { test, expect } from '@playwright/test'
  102 | 
  103 | test('Exploring CSS Selectors', async ({ page }) => {
  104 |     // Navigate to the SauceDemo login page
  105 |     await page.goto('https://www.makemytrip.com/');
  106 |     //await page.pause();
  107 |     // :visible --> match elements visible on a page 
  108 |     // page.locator('css=attr').action
  109 |     await page.locator('css=button').click();
  110 |     await page.locator('css=button:visible').first().click();
  111 | 
  112 |     //:has-text -> matches elements contains specific text(case-insensitive,trims whitespaces,substring)
  113 |     await page.locator('css=button:visible').locator('font:has-text("Flight Tracker")').click();
  114 | 
  115 |     //:text-is ->smallest element with exact text,requires full string,case sensitive&trims white spaces
  116 |     await page.locator('css=button:visible').locator('font:text-is("Flight Tracker")').click();
  117 | 
  118 |     //:text -> (case-insensitive, trims whitespaces, substring)
  119 |     await page.locator('css=button:visible').locator('font:text("Flight")').click();
  120 | 
  121 |     // :has -> matches elements that contain a descendent
  122 |     await page.locator('css=button:visible').locator('button:has(div.fisWidgetContent)').click();
  123 | 
  124 |     // :is -> matches elements that match any provided selectors
  125 |     await page.locator('css=button:visible').locator(':is(font:text("Flight"),span:text("Flight"))').click();
  126 | 
  127 |     // :nth-match -> matches the nth element (0-indexed) among those matching selector
  128 |     await page.locator('.DocSearch-Hit-Container').nth(0).click();
  129 |     await page.getByText('Installation').nth(-1).textContent();
  130 |     await page.locator('css=button:visible').first().click();
  131 |     // first(),last(),    
  132 |     /*  nth(0) selects the first element.
  133 |      nth(1) selects the second element.
  134 |      nth(-1) selects the last element.
  135 |      nth(-2) selects the second to last element. */
  136 | 
  137 | });
```