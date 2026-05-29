# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Shadowdom.spec.ts >> shadow dom2
- Location: tests\Shadowdom.spec.ts:18:1

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 16
Received: 0
```

# Page snapshot

```yaml
- generic [ref=e2]:
  - text: SHOP
  - navigation [ref=e3]:
    - generic [ref=e4]:
      - generic:
        - generic:
          - generic:
            - link "SHOP Home" [ref=e5] [cursor=pointer]:
              - /url: /
              - text: SHOP
            - 'link "Shopping cart: 0 items" [ref=e7] [cursor=pointer]':
              - /url: /cart
              - 'button "Shopping cart: 0 items" [ref=e8]':
                - generic [ref=e9]:
                  - img
        - generic [ref=e12]:
          - generic:
            - link "Men's Outerwear" [ref=e15] [cursor=pointer]:
              - /url: /list/mens_outerwear
            - link "Ladies Outerwear" [ref=e18] [cursor=pointer]:
              - /url: /list/ladies_outerwear
            - link "Men's T-Shirts" [ref=e21] [cursor=pointer]:
              - /url: /list/mens_tshirts
            - link "Ladies T-Shirts" [ref=e24] [cursor=pointer]:
              - /url: /list/ladies_tshirts
  - main [ref=e25]:
    - generic [ref=e26]:
      - img "Men's Outerwear" [ref=e28]
      - generic [ref=e29]:
        - heading "Men's Outerwear" [level=1] [ref=e30]
        - text: (16 items)
      - list [ref=e31]:
        - listitem [ref=e32]:
          - link "Men's Tech Shell Full-Zip Men's Tech Shell Full-Zip $50.20" [ref=e33] [cursor=pointer]:
            - /url: /detail/mens_outerwear/Men+s+Tech+Shell+Full-Zip
            - generic [ref=e34]:
              - img "Men's Tech Shell Full-Zip" [ref=e36]
              - generic [ref=e37]: Men's Tech Shell Full-Zip
              - generic [ref=e38]: $50.20
        - listitem [ref=e39]:
          - link "Anvil L/S Crew Neck - Grey Anvil L/S Crew Neck - Grey $22.15" [ref=e40] [cursor=pointer]:
            - /url: /detail/mens_outerwear/Anvil+L+S+Crew+Neck+-+Grey
            - generic [ref=e41]:
              - img "Anvil L/S Crew Neck - Grey" [ref=e43]
              - generic [ref=e44]: Anvil L/S Crew Neck - Grey
              - generic [ref=e45]: $22.15
        - listitem [ref=e46]:
          - link "Green Flex Fleece Zip Hoodie Green Flex Fleece Zip Hoodie $45.65" [ref=e47] [cursor=pointer]:
            - /url: /detail/mens_outerwear/Green+Flex+Fleece+Zip+Hoodie
            - generic [ref=e48]:
              - img "Green Flex Fleece Zip Hoodie" [ref=e50]
              - generic [ref=e51]: Green Flex Fleece Zip Hoodie
              - generic [ref=e52]: $45.65
        - listitem [ref=e53]:
          - link "Android Nylon Packable Jacket Android Nylon Packable Jacket $33.60" [ref=e54] [cursor=pointer]:
            - /url: /detail/mens_outerwear/Android+Nylon+Packable+Jacket
            - generic [ref=e55]:
              - img "Android Nylon Packable Jacket" [ref=e57]
              - generic [ref=e58]: Android Nylon Packable Jacket
              - generic [ref=e59]: $33.60
        - listitem [ref=e60]:
          - link "YouTube Ultimate Hooded Sweatshirt YouTube Ultimate Hooded Sweatshirt $32.35" [ref=e61] [cursor=pointer]:
            - /url: /detail/mens_outerwear/YouTube+Ultimate+Hooded+Sweatshirt
            - generic [ref=e62]:
              - img "YouTube Ultimate Hooded Sweatshirt" [ref=e64]
              - generic [ref=e65]: YouTube Ultimate Hooded Sweatshirt
              - generic [ref=e66]: $32.35
        - listitem [ref=e67]:
          - link "Grey Heather Fleece Zip Hoodie Grey Heather Fleece Zip Hoodie $38.85" [ref=e68] [cursor=pointer]:
            - /url: /detail/mens_outerwear/Grey+Heather+Fleece+Zip+Hoodie
            - generic [ref=e69]:
              - img "Grey Heather Fleece Zip Hoodie" [ref=e71]
              - generic [ref=e72]: Grey Heather Fleece Zip Hoodie
              - generic [ref=e73]: $38.85
        - listitem [ref=e74]:
          - link "Vastrm Hoodie Vastrm Hoodie $200.00" [ref=e75] [cursor=pointer]:
            - /url: /detail/mens_outerwear/Vastrm+Hoodie
            - generic [ref=e76]:
              - img "Vastrm Hoodie" [ref=e78]
              - generic [ref=e79]: Vastrm Hoodie
              - generic [ref=e80]: $200.00
        - listitem [ref=e81]:
          - link "Recycled Plastic Bottle Hoodie - Green Recycled Plastic Bottle Hoodie - Green $60.95" [ref=e82] [cursor=pointer]:
            - /url: /detail/mens_outerwear/Recycled+Plastic+Bottle+Hoodie+-+Green
            - generic [ref=e83]:
              - img "Recycled Plastic Bottle Hoodie - Green" [ref=e85]
              - generic [ref=e86]: Recycled Plastic Bottle Hoodie - Green
              - generic [ref=e87]: $60.95
        - listitem [ref=e88]:
          - link "Rowan Pullover Hood Rowan Pullover Hood $60.85" [ref=e89] [cursor=pointer]:
            - /url: /detail/mens_outerwear/Rowan+Pullover+Hood
            - generic [ref=e90]:
              - img "Rowan Pullover Hood" [ref=e92]
              - generic [ref=e93]: Rowan Pullover Hood
              - generic [ref=e94]: $60.85
        - listitem [ref=e95]:
          - link "Men's Voyage Fleece Jacket Men's Voyage Fleece Jacket $48.00" [ref=e96] [cursor=pointer]:
            - /url: /detail/mens_outerwear/Men+s+Voyage+Fleece+Jacket
            - generic [ref=e97]:
              - img "Men's Voyage Fleece Jacket" [ref=e99]
              - generic [ref=e100]: Men's Voyage Fleece Jacket
              - generic [ref=e101]: $48.00
        - listitem [ref=e102]:
          - link "Eco-Jersey Chrome Zip Up Hoodie Eco-Jersey Chrome Zip Up Hoodie $37.75" [ref=e103] [cursor=pointer]:
            - /url: /detail/mens_outerwear/Eco-Jersey+Chrome+Zip+Up+Hoodie
            - generic [ref=e104]:
              - img "Eco-Jersey Chrome Zip Up Hoodie" [ref=e106]
              - generic [ref=e107]: Eco-Jersey Chrome Zip Up Hoodie
              - generic [ref=e108]: $37.75
        - listitem [ref=e109]:
          - link "Android Colorblock Hooded Pullover Android Colorblock Hooded Pullover $50.20" [ref=e110] [cursor=pointer]:
            - /url: /detail/mens_outerwear/Android+Colorblock+Hooded+Pullover
            - generic [ref=e111]:
              - img "Android Colorblock Hooded Pullover" [ref=e113]
              - generic [ref=e114]: Android Colorblock Hooded Pullover
              - generic [ref=e115]: $50.20
        - listitem [ref=e116]:
          - link "Tri-blend Full-Zip Hoodie Tri-blend Full-Zip Hoodie $52.20" [ref=e117] [cursor=pointer]:
            - /url: /detail/mens_outerwear/Tri-blend+Full-Zip+Hoodie
            - generic [ref=e118]:
              - img "Tri-blend Full-Zip Hoodie" [ref=e120]
              - generic [ref=e121]: Tri-blend Full-Zip Hoodie
              - generic [ref=e122]: $52.20
        - listitem [ref=e123]:
          - link "Fleece Full-Zip Hoodie Fleece Full-Zip Hoodie $45.65" [ref=e124] [cursor=pointer]:
            - /url: /detail/mens_outerwear/Fleece+Full-Zip+Hoodie
            - generic [ref=e125]:
              - img "Fleece Full-Zip Hoodie" [ref=e127]
              - generic [ref=e128]: Fleece Full-Zip Hoodie
              - generic [ref=e129]: $45.65
        - listitem [ref=e130]:
          - link "Jacquard-Knit Full-Zip Fleece Jacquard-Knit Full-Zip Fleece $74.90" [ref=e131] [cursor=pointer]:
            - /url: /detail/mens_outerwear/Jacquard-Knit+Full-Zip+Fleece
            - generic [ref=e132]:
              - img "Jacquard-Knit Full-Zip Fleece" [ref=e134]
              - generic [ref=e135]: Jacquard-Knit Full-Zip Fleece
              - generic [ref=e136]: $74.90
        - listitem [ref=e137]:
          - link "YouTube Unisex Flex Fleece Zip Hoodie YouTube Unisex Flex Fleece Zip Hoodie $45.25" [ref=e138] [cursor=pointer]:
            - /url: /detail/mens_outerwear/YouTube+Unisex+Flex+Fleece+Zip+Hoodie
            - generic [ref=e139]:
              - img "YouTube Unisex Flex Fleece Zip Hoodie" [ref=e141]
              - generic [ref=e142]: YouTube Unisex Flex Fleece Zip Hoodie
              - generic [ref=e143]: $45.25
  - contentinfo [ref=e144]:
    - link "Made by Polymer" [ref=e145] [cursor=pointer]:
      - /url: https://www.polymer-project.org/3.0/toolbox/
    - generic [ref=e146]: Demo Only
  - generic: Men's Outerwear, loaded
```

# Test source

```ts
  1  | /*
  2  | All locators in Playwright by default work with elements in Shadow DOM. 
  3  | The exceptions are:
  4  | Locating by XPath does not pierce shadow roots.
  5  | */
  6  | import { test, expect } from "@playwright/test";
  7  | test('shadow dom', async ({ page }) => {
  8  |     await page.goto("https://books-pwakit.appspot.com/")
  9  |     await page.locator('#input').fill("Playwright automation", { timeout: 10000 });
  10 |     await page.keyboard.press("Enter");
  11 |     await page.waitForLoadState();
  12 |     const booksFound = await page.locator('h2.title').all();
  13 |     console.log("Books Found:", booksFound.length)
  14 |     expect(booksFound.length).toBe(20);
  15 | 
  16 | })
  17 | 
  18 | test('shadow dom2', async ({ page }) => {
  19 |     await page.goto("https://shop.polymer-project.org/")
  20 |     await page.locator("a[aria-label=\"Men's Outerwear Shop Now\"]").click();
  21 |     await page.waitForLoadState();
  22 |     const productsfound = await page.locator('div.title').all();
  23 |     console.log("Number of products found:", productsfound.length);
> 24 |     expect(productsfound.length).toBe(16);
     |                                  ^ Error: expect(received).toBe(expected) // Object.is equality
  25 |      await page.waitForLoadState();
  26 |       
  27 | })
  28 | 
  29 | 
```