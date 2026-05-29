# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Dropdown.spec.ts >> Autosuggest dropdown
- Location: tests\Dropdown.spec.ts:6:1

# Error details

```
Error: locator.fill: Error: strict mode violation: locator('input[name=\'q\']') resolved to 2 elements:
    1) <input name="q" value="" type="text" autocomplete="off" class="nw1UBF v1zwn25" title="Search for Products, Brands and More" placeholder="Search for Products, Brands and More"/> aka getByRole('textbox', { name: 'Search for Products, Brands' })
    2) <input readonly name="q" value="" type="text" autocomplete="off" class="nw1UBF v1zwn25" title="Search for Products, Brands and More" placeholder="Search for Products, Brands and More"/> aka locator('a').filter({ hasText: 'Search Icon' }).getByPlaceholder('Search for Products, Brands')

Call log:
  - waiting for locator('input[name=\'q\']')

```

# Page snapshot

```yaml
- generic [ref=e1]:
  - generic [ref=e13]:
    - generic [ref=e16]:
      - generic [ref=e18]:
        - generic [ref=e27]:
          - generic [ref=e29]:
            - img "Image" [ref=e32]
            - img "Image" [ref=e35]
          - link "Image Image" [ref=e37] [cursor=pointer]:
            - /url: /flights-travel-uhp-at-store?marketplace=FKT
            - img "Image" [ref=e40]
            - img "Image" [ref=e43]
        - generic [ref=e53]:
          - generic [ref=e54]:
            - img [ref=e55]
            - generic [ref=e58]: Location not set
          - generic [ref=e60]:
            - generic [ref=e61]: Select delivery location
            - img [ref=e62]
      - banner [ref=e70]:
        - generic [ref=e74]:
          - button "Search for Products, Brands and More" [ref=e75] [cursor=pointer]:
            - img "Search Icon" [ref=e76]
          - textbox "Search for Products, Brands and More" [ref=e80]
        - generic [ref=e81]:
          - generic [ref=e84]:
            - generic [ref=e86]:
              - link "Login" [ref=e87] [cursor=pointer]:
                - /url: /account/login?ret=/
                - img "Login" [ref=e88]
                - generic [ref=e89]: Login
              - img "Chevron" [ref=e90]
            - link "Login" [ref=e94] [cursor=pointer]:
              - /url: /account/login?ret=/
          - generic [ref=e99]:
            - link "More" [ref=e100] [cursor=pointer]:
              - /url: "#"
              - generic [ref=e101]: More
            - img "Chevron" [ref=e102]
          - link "Cart Cart" [ref=e105] [cursor=pointer]:
            - /url: /viewcart?marketplace=FLIPKART
            - img "Cart" [ref=e106]
            - generic [ref=e107]: Cart
      - generic [ref=e109]:
        - link "For You" [ref=e114] [cursor=pointer]:
          - /url: https://www.flipkart.com/
          - generic [ref=e116]:
            - img [ref=e119]
            - generic [ref=e120]: For You
        - link "Fashion" [ref=e125] [cursor=pointer]:
          - /url: /aw-base-new-inline-2025-at-store
          - generic [ref=e127]:
            - img [ref=e130]
            - generic [ref=e131]: Fashion
        - link "Mobiles" [ref=e136] [cursor=pointer]:
          - /url: /mobile-phones-sasa-lele-2026-ab-inline-at-store
          - generic [ref=e138]:
            - img [ref=e141]
            - generic [ref=e142]: Mobiles
        - link "Beauty" [ref=e147] [cursor=pointer]:
          - /url: /bpc-bau-new-inline-at-store
          - generic [ref=e149]:
            - img [ref=e152]
            - generic [ref=e153]: Beauty
        - link "Electronics" [ref=e158] [cursor=pointer]:
          - /url: /new-elec-clp-march-at-store
          - generic [ref=e160]:
            - img [ref=e163]
            - generic [ref=e164]: Electronics
        - link "Home" [ref=e169] [cursor=pointer]:
          - /url: /home-kitchen-25-at-store
          - generic [ref=e171]:
            - img [ref=e174]
            - generic [ref=e175]: Home
        - link "Appliances" [ref=e180] [cursor=pointer]:
          - /url: /tv-and-appliances-inline-ab-at-store
          - generic [ref=e182]:
            - img [ref=e185]
            - generic [ref=e186]: Appliances
        - link "Toys, baby.." [ref=e191] [cursor=pointer]:
          - /url: /toys-baby-2025-new-at-store
          - generic [ref=e193]:
            - img [ref=e196]
            - generic [ref=e197]: Toys, baby..
        - link "Food & Health" [ref=e202] [cursor=pointer]:
          - /url: /fnhc-2025-new-at-store
          - generic [ref=e204]:
            - img [ref=e207]
            - generic [ref=e208]: Food & Health
        - link "Auto Accessories" [ref=e213] [cursor=pointer]:
          - /url: /aa-2025-new-at-store
          - generic [ref=e215]:
            - img [ref=e218]
            - generic [ref=e219]: Auto Accessories
        - link "2 Wheelers" [ref=e224] [cursor=pointer]:
          - /url: /twowheelers-at-store
          - generic [ref=e226]:
            - img [ref=e229]
            - generic [ref=e230]: 2 Wheelers
        - link "Sports & Fitness" [ref=e235] [cursor=pointer]:
          - /url: /sf-inline-2025-at-store
          - generic [ref=e237]:
            - img [ref=e240]
            - generic [ref=e241]: Sports & Fitness
        - link "Books & Media" [ref=e246] [cursor=pointer]:
          - /url: /booksmedia-2025-at-store
          - generic [ref=e248]:
            - img [ref=e251]
            - generic [ref=e252]: Books & Media
        - link "Furniture" [ref=e257] [cursor=pointer]:
          - /url: /india-ka-furniture-studio-inlines-at-store
          - generic [ref=e259]:
            - img [ref=e262]
            - generic [ref=e263]: Furniture
    - generic [ref=e271]:
      - generic [ref=e286]:
        - link "Image" [ref=e293] [cursor=pointer]:
          - /url: /june-eoss-eh-2026-at-store?param=765433452345&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InNvdXJjZUNvbnRlbnRUeXBlIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6InNvdXJjZUNvbnRlbnRUeXBlIiwiaW5mZXJlbmNlVHlwZSI6IlNDVCIsInZhbHVlIjoiSUFEIiwidmFsdWVUeXBlIjoiU0lOR0xFX1ZBTFVFRCJ9fX19fQ%3D%3D&nnc=YICTZHKXC3NV_IAD&BU=Mixed
          - img "Image" [ref=e296]
        - link "Image" [ref=e303] [cursor=pointer]:
          - /url: /infinite-m3-at-store?ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InNvdXJjZUNvbnRlbnRUeXBlIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6InNvdXJjZUNvbnRlbnRUeXBlIiwiaW5mZXJlbmNlVHlwZSI6IlNDVCIsInZhbHVlIjoiSUFEIiwidmFsdWVUeXBlIjoiU0lOR0xFX1ZBTFVFRCJ9fX19fQ%3D%3D&nnc=XU7IIKMVY3T7_IAD&BU=Mixed
          - img "Image" [ref=e306]
        - link "Image" [ref=e313] [cursor=pointer]:
          - /url: /hrx-and-rare-at-store?ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InNvdXJjZUNvbnRlbnRUeXBlIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6InNvdXJjZUNvbnRlbnRUeXBlIiwiaW5mZXJlbmNlVHlwZSI6IlNDVCIsInZhbHVlIjoiQUQiLCJ2YWx1ZVR5cGUiOiJTSU5HTEVfVkFMVUVEIn19fX19&nnc=76WR6G0RKN6M_AD&BU=Mixed
          - img "Image" [ref=e316]
        - link "Image" [ref=e323] [cursor=pointer]:
          - /url: /food-products/breakfast-cereal/pr?sid=eat%2Ccpy&p%5B%5D=facets.brand%255B%255D%3DTrue%2BElements&sort=recency_desc&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InNvdXJjZUNvbnRlbnRUeXBlIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6InNvdXJjZUNvbnRlbnRUeXBlIiwiaW5mZXJlbmNlVHlwZSI6IlNDVCIsInZhbHVlIjoiQUQiLCJ2YWx1ZVR5cGUiOiJTSU5HTEVfVkFMVUVEIn19fX19&nnc=FFYGZE7R1X18_AD&BU=Mixed
          - img "Image" [ref=e326]
        - link "Image" [ref=e333] [cursor=pointer]:
          - /url: /triggr-arcus-one-60h-battery-4-mic-enc-dual-pairing-rubber-grip-13mm-drivers-v6-0-bluetooth/p/itmcaf717e45f345?pid=ACCGNFV3VGRBUHTQ&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InNvdXJjZUNvbnRlbnRUeXBlIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6InNvdXJjZUNvbnRlbnRUeXBlIiwiaW5mZXJlbmNlVHlwZSI6IlNDVCIsInZhbHVlIjoiQUQiLCJ2YWx1ZVR5cGUiOiJTSU5HTEVfVkFMVUVEIn19fX19&nnc=ZE4S6B3J6JV5_AD&BU=Mixed
          - img "Image" [ref=e336]
        - link "Image" [ref=e343] [cursor=pointer]:
          - /url: https://dl.flipkart.com/dl/nothing-phone-4a-black-256-gb/p/itm47712249513d4?pid=MOBHK7DDHT8VHYFZ&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InNvdXJjZUNvbnRlbnRUeXBlIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6InNvdXJjZUNvbnRlbnRUeXBlIiwiaW5mZXJlbmNlVHlwZSI6IlNDVCIsInZhbHVlIjoiQUQiLCJ2YWx1ZVR5cGUiOiJTSU5HTEVfVkFMVUVEIn19fX19&nnc=V388NWVY3AD4_AD&BU=Mixed
          - img "Image" [ref=e346]
        - link "Image" [ref=e353] [cursor=pointer]:
          - /url: /vehicles/bikes-scooters/~cs-122k959mb2/pr?sid=7dk%2C0aj&collection-tab-name=Ampere+Nexus+EVs&pageCriteria=default&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InNvdXJjZUNvbnRlbnRUeXBlIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6InNvdXJjZUNvbnRlbnRUeXBlIiwiaW5mZXJlbmNlVHlwZSI6IlNDVCIsInZhbHVlIjoiQUQiLCJ2YWx1ZVR5cGUiOiJTSU5HTEVfVkFMVUVEIn19fX19&nnc=H1FY1YDG5OLP_AD&BU=Mixed
          - img "Image" [ref=e356]
        - link "Image" [ref=e363] [cursor=pointer]:
          - /url: /blue-star-2025-model-1-5-ton-5-split-inverter-ac/p/itmedf4eb4212631?pid=ACNHMH5ZPCHJEZUV&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InNvdXJjZUNvbnRlbnRUeXBlIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6InNvdXJjZUNvbnRlbnRUeXBlIiwiaW5mZXJlbmNlVHlwZSI6IlNDVCIsInZhbHVlIjoiQUQiLCJ2YWx1ZVR5cGUiOiJTSU5HTEVfVkFMVUVEIn19fX19&nnc=OH2N95H01H10_AD&BU=Mixed
          - img "Image" [ref=e366]
        - link "Image" [ref=e373] [cursor=pointer]:
          - /url: /kitchen-cookware-serveware/water-bottles-flasks/pr?sid=upp%2C3t7&marketplace=FLIPKART&p%5B%5D=facets.brand%255B%255D%3DMILTON&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InNvdXJjZUNvbnRlbnRUeXBlIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6InNvdXJjZUNvbnRlbnRUeXBlIiwiaW5mZXJlbmNlVHlwZSI6IlNDVCIsInZhbHVlIjoiQUQiLCJ2YWx1ZVR5cGUiOiJTSU5HTEVfVkFMVUVEIn19fX19&nnc=0K85N9RFUSIG_AD&BU=Mixed
          - img "Image" [ref=e376]
        - link "Image" [ref=e383] [cursor=pointer]:
          - /url: /footwear/mens-footwear/pr?sid=osp%2Ccil&p%5B%5D=facets.brand%255B%255D%3DCROCS&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InNvdXJjZUNvbnRlbnRUeXBlIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6InNvdXJjZUNvbnRlbnRUeXBlIiwiaW5mZXJlbmNlVHlwZSI6IlNDVCIsInZhbHVlIjoiQUQiLCJ2YWx1ZVR5cGUiOiJTSU5HTEVfVkFMVUVEIn19fX19&nnc=B4RWPIJ21YQL_AD&BU=Mixed
          - img "Image" [ref=e386]
      - generic [ref=e409]:
        - link "Image" [ref=e414] [cursor=pointer]:
          - /url: /electronics-event-days-at-ads-store?ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InNvdXJjZUNvbnRlbnRUeXBlIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6InNvdXJjZUNvbnRlbnRUeXBlIiwiaW5mZXJlbmNlVHlwZSI6IlNDVCIsInZhbHVlIjoiQUQiLCJ2YWx1ZVR5cGUiOiJTSU5HTEVfVkFMVUVEIn19fX19&nnc=7M5JXZ8X96RE_AD&BU=Mixed
          - img "Image" [ref=e417]
        - link "Image" [ref=e422] [cursor=pointer]:
          - /url: /clothing-and-accessories/pr?sid=clo&marketplace=FLIPKART&p%5B%5D=facets.brand%255B%255D%3DRED%2BTAPE&p%5B%5D=facets.ideal_for%255B%255D%3DMen&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InNvdXJjZUNvbnRlbnRUeXBlIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6InNvdXJjZUNvbnRlbnRUeXBlIiwiaW5mZXJlbmNlVHlwZSI6IlNDVCIsInZhbHVlIjoiQUQiLCJ2YWx1ZVR5cGUiOiJTSU5HTEVfVkFMVUVEIn19fX19&nnc=S1ZC6D8AWIDU_AD&BU=Mixed
          - img "Image" [ref=e425]
        - link "Image" [ref=e430] [cursor=pointer]:
          - /url: /osp/~cs-3dtnz54l9k/pr?sid=osp&collection-tab-name=Campus+Kids&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InNvdXJjZUNvbnRlbnRUeXBlIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6InNvdXJjZUNvbnRlbnRUeXBlIiwiaW5mZXJlbmNlVHlwZSI6IlNDVCIsInZhbHVlIjoiQUQiLCJ2YWx1ZVR5cGUiOiJTSU5HTEVfVkFMVUVEIn19fX19&nnc=AE2ECYUY16YA_AD&BU=Mixed
          - img "Image" [ref=e433]
      - generic [ref=e443]:
        - generic [ref=e447]:
          - img "Image" [ref=e450]
          - generic [ref=e454]: On everybody's list
        - generic [ref=e457]:
          - link "Image LED Fog,Angel Wings Light & more From ₹99" [ref=e462] [cursor=pointer]:
            - /url: /automotive-accessories/vehicle-lights/pr?sid=1mt%2C85k&marketplace=FLIPKART&p%5B%5D=facets.vehicle_model_name%255B%255D%3DUniversal%2BFor%2BBike&hpid=yHrfSk1REhaigL3ktzKmwKp7_Hsxr70nj65vMAAFKlc%3D&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InZhbHVlQ2FsbG91dCI6eyJtdWx0aVZhbHVlZEF0dHJpYnV0ZSI6eyJrZXkiOiJ2YWx1ZUNhbGxvdXQiLCJpbmZlcmVuY2VUeXBlIjoiVkFMVUVfQ0FMTE9VVCIsInZhbHVlcyI6WyJGcm9tIOKCuTk5Il0sInZhbHVlVHlwZSI6Ik1VTFRJX1ZBTFVFRCJ9fSwiaGVyb1BpZCI6eyJzaW5nbGVWYWx1ZUF0dHJpYnV0ZSI6eyJrZXkiOiJoZXJvUGlkIiwiaW5mZXJlbmNlVHlwZSI6IlBJRCIsInZhbHVlIjoiVklMSEdYR1VHSFVDUUdDWSIsInZhbHVlVHlwZSI6IlNJTkdMRV9WQUxVRUQifX0sInRpdGxlIjp7Im11bHRpVmFsdWVkQXR0cmlidXRlIjp7ImtleSI6InRpdGxlIiwiaW5mZXJlbmNlVHlwZSI6IlRJVExFIiwidmFsdWVzIjpbIkJpa2UgTGlnaHQgQnVsYnMiXSwidmFsdWVUeXBlIjoiTVVMVElfVkFMVUVEIn19fX19&BU=Mixed
            - img "Image" [ref=e472]
            - generic [ref=e475]:
              - generic [ref=e476]: LED Fog,Angel Wings Light & more
              - generic [ref=e477]: From ₹99
          - link "Image Milton, Cello & more From ₹129" [ref=e482] [cursor=pointer]:
            - /url: /kitchen-cookware-serveware/water-bottles-flasks/pr?sid=upp%2C3t7&marketplace=FLIPKART&sort=popularity&p%5B%5D=facets.price_range.from%3D129&p%5B%5D=facets.price_range.to%3DMax&hpid=uBvWEo4NUmh0PT8_4P0PDap7_Hsxr70nj65vMAAFKlc%3D&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InZhbHVlQ2FsbG91dCI6eyJtdWx0aVZhbHVlZEF0dHJpYnV0ZSI6eyJrZXkiOiJ2YWx1ZUNhbGxvdXQiLCJpbmZlcmVuY2VUeXBlIjoiVkFMVUVfQ0FMTE9VVCIsInZhbHVlcyI6WyJGcm9tIOKCuTEyOSJdLCJ2YWx1ZVR5cGUiOiJNVUxUSV9WQUxVRUQifX0sImhlcm9QaWQiOnsic2luZ2xlVmFsdWVBdHRyaWJ1dGUiOnsia2V5IjoiaGVyb1BpZCIsImluZmVyZW5jZVR5cGUiOiJQSUQiLCJ2YWx1ZSI6IkJPVEZGRzZLVUdNWUZTWkciLCJ2YWx1ZVR5cGUiOiJTSU5HTEVfVkFMVUVEIn19LCJ0aXRsZSI6eyJtdWx0aVZhbHVlZEF0dHJpYnV0ZSI6eyJrZXkiOiJ0aXRsZSIsImluZmVyZW5jZVR5cGUiOiJUSVRMRSIsInZhbHVlcyI6WyJXYXRlciBCb3R0bGVzIl0sInZhbHVlVHlwZSI6Ik1VTFRJX1ZBTFVFRCJ9fX19fQ%3D%3D&BU=Mixed
            - img "Image" [ref=e492]
            - generic [ref=e495]:
              - generic [ref=e496]: Milton, Cello & more
              - generic [ref=e497]: From ₹129
          - link "Image Explore Now Special offer" [ref=e502] [cursor=pointer]:
            - /url: /all/~cs-359f3a4de7e85b4966933c50c93fc42b/pr?sid=0pm%2Cfcn%2C821&marketplace=FLIPKART&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InZhbHVlQ2FsbG91dCI6eyJtdWx0aVZhbHVlZEF0dHJpYnV0ZSI6eyJrZXkiOiJ2YWx1ZUNhbGxvdXQiLCJpbmZlcmVuY2VUeXBlIjoiVkFMVUVfQ0FMTE9VVCIsInZhbHVlcyI6WyJTcGVjaWFsIG9mZmVyIl0sInZhbHVlVHlwZSI6Ik1VTFRJX1ZBTFVFRCJ9fSwidGl0bGUiOnsibXVsdGlWYWx1ZWRBdHRyaWJ1dGUiOnsia2V5IjoidGl0bGUiLCJpbmZlcmVuY2VUeXBlIjoiVElUTEUiLCJ2YWx1ZXMiOlsiRWFycGhvbmVzIl0sInZhbHVlVHlwZSI6Ik1VTFRJX1ZBTFVFRCJ9fSwiaGVyb1BpZCI6eyJzaW5nbGVWYWx1ZUF0dHJpYnV0ZSI6eyJrZXkiOiJoZXJvUGlkIiwiaW5mZXJlbmNlVHlwZSI6IlBJRCIsInZhbHVlIjoiQUNDRlo5NU01SlRaUUgzRiIsInZhbHVlVHlwZSI6IlNJTkdMRV9WQUxVRUQifX19fX0%3D&BU=Mixed
            - img "Image" [ref=e512]
            - generic [ref=e515]:
              - generic [ref=e516]: Explore Now
              - generic [ref=e517]: Special offer
          - link "Image Breezy, checked & more Under ₹299" [ref=e522] [cursor=pointer]:
            - /url: /clothing-and-accessories/topwear/shirts/pr?sid=clo%2Cash%2Caxc&p%5B%5D=facets.price_range.from%3DMin&p%5B%5D=facets.price_range.to%3D299&p%5B%5D=facets.trend_markers%3D1&param=34724&hpid=SO4tG89TAaE3nJyUpM41Uap7_Hsxr70nj65vMAAFKlc%3D&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InZhbHVlQ2FsbG91dCI6eyJtdWx0aVZhbHVlZEF0dHJpYnV0ZSI6eyJrZXkiOiJ2YWx1ZUNhbGxvdXQiLCJpbmZlcmVuY2VUeXBlIjoiVkFMVUVfQ0FMTE9VVCIsInZhbHVlcyI6WyJVbmRlciDigrkyOTkiXSwidmFsdWVUeXBlIjoiTVVMVElfVkFMVUVEIn19LCJoZXJvUGlkIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6Imhlcm9QaWQiLCJpbmZlcmVuY2VUeXBlIjoiUElEIiwidmFsdWUiOiJTSFRIRDRYUEY0SFlBOEJHIiwidmFsdWVUeXBlIjoiU0lOR0xFX1ZBTFVFRCJ9fSwidGl0bGUiOnsibXVsdGlWYWx1ZWRBdHRyaWJ1dGUiOnsia2V5IjoidGl0bGUiLCJpbmZlcmVuY2VUeXBlIjoiVElUTEUiLCJ2YWx1ZXMiOlsiU3BveWwgU2hpcnRzIl0sInZhbHVlVHlwZSI6Ik1VTFRJX1ZBTFVFRCJ9fX19fQ%3D%3D&BU=Mixed
            - img "Image" [ref=e532]
            - generic [ref=e535]:
              - generic [ref=e536]: Breezy, checked & more
              - generic [ref=e537]: Under ₹299
      - generic [ref=e547]:
        - generic [ref=e551]:
          - img "Image" [ref=e554]
          - generic [ref=e558]: Popular picks
        - generic [ref=e561]:
          - link "Image Shop Now! Under ₹199" [ref=e566] [cursor=pointer]:
            - /url: /clo/qfl/~cs-f80fesihmf/pr?sid=clo%2Cqfl&collection-tab-name=Bra%2C+Panty%2C+Lingerie+set&p%5B%5D=facets.ideal_for%255B%255D%3DWomen&p%5B%5D=facets.price_range.from%3DMin&p%5B%5D=facets.price_range.to%3D199&param=3456&hpid=WR-JP5FwW5Tvtr5AQ0VdsKp7_Hsxr70nj65vMAAFKlc%3D&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InZhbHVlQ2FsbG91dCI6eyJtdWx0aVZhbHVlZEF0dHJpYnV0ZSI6eyJrZXkiOiJ2YWx1ZUNhbGxvdXQiLCJpbmZlcmVuY2VUeXBlIjoiVkFMVUVfQ0FMTE9VVCIsInZhbHVlcyI6WyJVbmRlciDigrkxOTkiXSwidmFsdWVUeXBlIjoiTVVMVElfVkFMVUVEIn19LCJoZXJvUGlkIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6Imhlcm9QaWQiLCJpbmZlcmVuY2VUeXBlIjoiUElEIiwidmFsdWUiOiJQQU5HRzY5QVZBQVdQNFlBIiwidmFsdWVUeXBlIjoiU0lOR0xFX1ZBTFVFRCJ9fSwidGl0bGUiOnsibXVsdGlWYWx1ZWRBdHRyaWJ1dGUiOnsia2V5IjoidGl0bGUiLCJpbmZlcmVuY2VUeXBlIjoiVElUTEUiLCJ2YWx1ZXMiOlsiQnJhLHBhbnR5Il0sInZhbHVlVHlwZSI6Ik1VTFRJX1ZBTFVFRCJ9fX19fQ%3D%3D&BU=Mixed
            - img "Image" [ref=e576]
            - generic [ref=e579]:
              - generic [ref=e580]: Shop Now!
              - generic [ref=e581]: Under ₹199
          - link "Image Denver, Setwet... Upto 70% Off" [ref=e586] [cursor=pointer]:
            - /url: /beauty-and-grooming/fragrances/deodorants/pr?sid=g9b%2C0yh%2Cvp1&p%5B%5D=facets.fulfilled_by%255B%255D%3DPlus%2B%2528FAssured%2529&p%5B%5D=facets.rating%255B%255D%3D3%25E2%2598%2585%2B%2526%2Babove&hpid=Sv1sVpv-pnyTDX78pVm33qp7_Hsxr70nj65vMAAFKlc%3D&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InZhbHVlQ2FsbG91dCI6eyJtdWx0aVZhbHVlZEF0dHJpYnV0ZSI6eyJrZXkiOiJ2YWx1ZUNhbGxvdXQiLCJpbmZlcmVuY2VUeXBlIjoiVkFMVUVfQ0FMTE9VVCIsInZhbHVlcyI6WyJVcHRvIDcwJSBPZmYiXSwidmFsdWVUeXBlIjoiTVVMVElfVkFMVUVEIn19LCJoZXJvUGlkIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6Imhlcm9QaWQiLCJpbmZlcmVuY2VUeXBlIjoiUElEIiwidmFsdWUiOiJERU9ITUQ0M0JGRUFIQzlOIiwidmFsdWVUeXBlIjoiU0lOR0xFX1ZBTFVFRCJ9fSwidGl0bGUiOnsibXVsdGlWYWx1ZWRBdHRyaWJ1dGUiOnsia2V5IjoidGl0bGUiLCJpbmZlcmVuY2VUeXBlIjoiVElUTEUiLCJ2YWx1ZXMiOlsiRGVvZG9yYW50cyJdLCJ2YWx1ZVR5cGUiOiJNVUxUSV9WQUxVRUQifX19fX0%3D&BU=Mixed
            - img "Image" [ref=e596]
            - generic [ref=e599]:
              - generic [ref=e600]: Denver, Setwet...
              - generic [ref=e601]: Upto 70% Off
          - link "Image Watches Under ₹499" [ref=e606] [cursor=pointer]:
            - /url: /watches/wrist-watches/pr?sid=r18%2Cf13&p%5B%5D=facets.price_range.from%3DMin&p%5B%5D=facets.price_range.to%3D500&p%5B%5D=facets.ideal_for%255B%255D%3DMen&p%5B%5D=facets.theme%255B%255D%3DBlack%2BDial&hpid=4-Ezsxw9rmoCW1qTzB58kqp7_Hsxr70nj65vMAAFKlc%3D&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InZhbHVlQ2FsbG91dCI6eyJtdWx0aVZhbHVlZEF0dHJpYnV0ZSI6eyJrZXkiOiJ2YWx1ZUNhbGxvdXQiLCJpbmZlcmVuY2VUeXBlIjoiVkFMVUVfQ0FMTE9VVCIsInZhbHVlcyI6WyJVbmRlciDigrk0OTkiXSwidmFsdWVUeXBlIjoiTVVMVElfVkFMVUVEIn19LCJoZXJvUGlkIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6Imhlcm9QaWQiLCJpbmZlcmVuY2VUeXBlIjoiUElEIiwidmFsdWUiOiJXQVRHVlJVMlpSR1ZURU5NIiwidmFsdWVUeXBlIjoiU0lOR0xFX1ZBTFVFRCJ9fSwidGl0bGUiOnsibXVsdGlWYWx1ZWRBdHRyaWJ1dGUiOnsia2V5IjoidGl0bGUiLCJpbmZlcmVuY2VUeXBlIjoiVElUTEUiLCJ2YWx1ZXMiOlsiQmxhY2sgRGlhbCJdLCJ2YWx1ZVR5cGUiOiJNVUxUSV9WQUxVRUQifX19fX0%3D&BU=Mixed
            - img "Image" [ref=e616]
            - generic [ref=e619]:
              - generic [ref=e620]: Watches
              - generic [ref=e621]: Under ₹499
          - link "Image Top Picks Special offer" [ref=e626] [cursor=pointer]:
            - /url: /all/~cs-b45e4b84d31eefa150b73b4693a3c5a1/pr?sid=4rr%2Ckm5%2Cipq%2Clrv&marketplace=FLIPKART&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InZhbHVlQ2FsbG91dCI6eyJtdWx0aVZhbHVlZEF0dHJpYnV0ZSI6eyJrZXkiOiJ2YWx1ZUNhbGxvdXQiLCJpbmZlcmVuY2VUeXBlIjoiVkFMVUVfQ0FMTE9VVCIsInZhbHVlcyI6WyJTcGVjaWFsIG9mZmVyIl0sInZhbHVlVHlwZSI6Ik1VTFRJX1ZBTFVFRCJ9fSwidGl0bGUiOnsibXVsdGlWYWx1ZWRBdHRyaWJ1dGUiOnsia2V5IjoidGl0bGUiLCJpbmZlcmVuY2VUeXBlIjoiVElUTEUiLCJ2YWx1ZXMiOlsiU2NyZWVuIEd1YXJkcyJdLCJ2YWx1ZVR5cGUiOiJNVUxUSV9WQUxVRUQifX0sImhlcm9QaWQiOnsic2luZ2xlVmFsdWVBdHRyaWJ1dGUiOnsia2V5IjoiaGVyb1BpZCIsImluZmVyZW5jZVR5cGUiOiJQSUQiLCJ2YWx1ZSI6IkFDQ0hKTUpXRE5OVDVXQ0YiLCJ2YWx1ZVR5cGUiOiJTSU5HTEVfVkFMVUVEIn19fX19&BU=Mixed
            - img "Image" [ref=e636]
            - generic [ref=e639]:
              - generic [ref=e640]: Top Picks
              - generic [ref=e641]: Special offer
      - generic [ref=e651]:
        - generic [ref=e655]: Brands in Spotlight
        - generic [ref=e657]:
          - link "Image" [ref=e662] [cursor=pointer]:
            - /url: /bags-wallets-belts/luggage-travel/~cs-gyn01waeou/pr?sid=reh%2Cplk&collection-tab-name=Kamiliant&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InNvdXJjZUNvbnRlbnRUeXBlIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6InNvdXJjZUNvbnRlbnRUeXBlIiwiaW5mZXJlbmNlVHlwZSI6IlNDVCIsInZhbHVlIjoiQUQiLCJ2YWx1ZVR5cGUiOiJTSU5HTEVfVkFMVUVEIn19fX19&nnc=2SRNONIJXGXQ_AD&BU=Mixed
            - img "Image" [ref=e665]
          - link "Image" [ref=e670] [cursor=pointer]:
            - /url: /bags-wallets-belts/~cs-8iqims0u9h/pr?sid=reh&collection-tab-name=Safari_Magnum&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InNvdXJjZUNvbnRlbnRUeXBlIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6InNvdXJjZUNvbnRlbnRUeXBlIiwiaW5mZXJlbmNlVHlwZSI6IlNDVCIsInZhbHVlIjoiQUQiLCJ2YWx1ZVR5cGUiOiJTSU5HTEVfVkFMVUVEIn19fX19&nnc=RM9XI94Z576Y_AD&BU=Mixed
            - img "Image" [ref=e673]
          - link "Image" [ref=e678] [cursor=pointer]:
            - /url: /mens-footwear/pr?sid=osp%2Ccil&p%5B%5D=facets.discount_range_v1%255B%255D%3D50%2525%2Bor%2Bmore&p%5B%5D=facets.brand%255B%255D%3DADIDAS&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InNvdXJjZUNvbnRlbnRUeXBlIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6InNvdXJjZUNvbnRlbnRUeXBlIiwiaW5mZXJlbmNlVHlwZSI6IlNDVCIsInZhbHVlIjoiQUQiLCJ2YWx1ZVR5cGUiOiJTSU5HTEVfVkFMVUVEIn19fX19&nnc=VJSURK6QFQDA_AD&BU=Mixed
            - img "Image" [ref=e681]
      - generic [ref=e693]:
        - link "Image" [ref=e698] [cursor=pointer]:
          - /url: /beauty-and-grooming/~cs-ik26tk4vrp/pr?sid=g9b&collection-tab-name=Colpal+VW&pageCriteria=default&sort=recency_desc&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InNvdXJjZUNvbnRlbnRUeXBlIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6InNvdXJjZUNvbnRlbnRUeXBlIiwiaW5mZXJlbmNlVHlwZSI6IlNDVCIsInZhbHVlIjoiQUQiLCJ2YWx1ZVR5cGUiOiJTSU5HTEVfVkFMVUVEIn19fX19&nnc=W7Q5T8Z45N2E_AD&BU=Mixed
          - img "Image" [ref=e701]
        - link "Image" [ref=e706] [cursor=pointer]:
          - /url: /triggr-arcus-one-60h-battery-4-mic-enc-dual-pairing-rubber-grip-13mm-drivers-v6-0-bluetooth/p/itmcaf717e45f345?pid=SMWH889N6PDHQGDF&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InNvdXJjZUNvbnRlbnRUeXBlIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6InNvdXJjZUNvbnRlbnRUeXBlIiwiaW5mZXJlbmNlVHlwZSI6IlNDVCIsInZhbHVlIjoiQUQiLCJ2YWx1ZVR5cGUiOiJTSU5HTEVfVkFMVUVEIn19fX19&nnc=VJB4YVDLK3GJ_AD&BU=Mixed
          - img "Image" [ref=e709]
        - link "Image" [ref=e714] [cursor=pointer]:
          - /url: /kyh/~cs-wvokhtqax9/pr?sid=kyh&collection-tab-name=Little+Angel+&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InNvdXJjZUNvbnRlbnRUeXBlIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6InNvdXJjZUNvbnRlbnRUeXBlIiwiaW5mZXJlbmNlVHlwZSI6IlNDVCIsInZhbHVlIjoiQUQiLCJ2YWx1ZVR5cGUiOiJTSU5HTEVfVkFMVUVEIn19fX19&nnc=F193T7KCISS9_AD&BU=Mixed
          - img "Image" [ref=e717]
      - generic [ref=e727]:
        - generic [ref=e731]:
          - img "Image" [ref=e734]
          - generic [ref=e736]:
            - generic [ref=e738]: Shop for a Cool Summer
            - link [ref=e739] [cursor=pointer]:
              - /url: /offers-list/shop-for-a-cool-summer?screen=dynamic&pk=contentTags%3DGCD_THEME_5~marketplace%3DFLIPKART~widgetType%3DdealCardV3~contentType%3DpersonalisedRecommendation%2FC5&marketplace=FLIPKART&BU=Mixed
              - img [ref=e742]
        - generic [ref=e746]:
          - link "Image Face Wash Min. 50% Off" [ref=e751] [cursor=pointer]:
            - /url: https://www.flipkart.com/all/~cs-5ab19791d4f627a2a36b60d5791384ca/pr?sid=g9b,ema,5la,jav&marketplace=FLIPKART&restrictLocale=true&BU=Mixed
            - img "Image" [ref=e761]
            - generic [ref=e764]:
              - generic [ref=e765]: Face Wash
              - generic [ref=e766]: Min. 50% Off
          - link "Image Men’s Casual Shoes Min. 70% Off" [ref=e771] [cursor=pointer]:
            - /url: https://www.flipkart.com/all/~cs-28462d7669ffdf82990baaadbb6225e0/pr?sid=osp,cil,e1f&marketplace=FLIPKART&restrictLocale=true&BU=Mixed
            - img "Image" [ref=e781]
            - generic [ref=e784]:
              - generic [ref=e785]: Men’s Casual Shoes
              - generic [ref=e786]: Min. 70% Off
          - link "Image Men's Track Pants Min. 50% Off" [ref=e791] [cursor=pointer]:
            - /url: https://www.flipkart.com/all/~cs-a25bfe08632f1095aae6efcf69602ad9/pr?sid=clo,vua,jlk,6ql&marketplace=FLIPKART&restrictLocale=true&BU=Mixed
            - img "Image" [ref=e801]
            - generic [ref=e804]:
              - generic [ref=e805]: Men's Track Pants
              - generic [ref=e806]: Min. 50% Off
          - link "Image Men’s Slippers & Flip Flops Min. 70% Off" [ref=e811] [cursor=pointer]:
            - /url: https://www.flipkart.com/all/~cs-79e42ad52149a075d0a3b31f35294baa/pr?sid=osp,cil,e1r&marketplace=FLIPKART&restrictLocale=true&BU=Mixed
            - img "Image" [ref=e821]
            - generic [ref=e824]:
              - generic [ref=e825]: Men’s Slippers & Flip Flops
              - generic [ref=e826]: Min. 70% Off
      - generic [ref=e836]:
        - generic [ref=e840]:
          - img "Image" [ref=e843]
          - generic [ref=e845]:
            - generic [ref=e847]: Home Decor & Furnishing
            - link [ref=e848] [cursor=pointer]:
              - /url: /offers-list/recommended-for-you?screen=dynamic&pk=contentTags%3DGCD_THEME_2~marketplace%3DFLIPKART~widgetType%3DdealCardV3~contentType%3DpersonalisedRecommendation%2FC5&marketplace=FLIPKART&BU=Mixed
              - img [ref=e851]
        - generic [ref=e855]:
          - link "Image Key Holders Min. 50% Off" [ref=e860] [cursor=pointer]:
            - /url: https://www.flipkart.com/all/~cs-a808c7af79dac1cca11dce04f7de4698/pr?sid=arb,a77,8js&marketplace=FLIPKART&restrictLocale=true&BU=Mixed
            - img "Image" [ref=e870]
            - generic [ref=e873]:
              - generic [ref=e874]: Key Holders
              - generic [ref=e875]: Min. 50% Off
          - link "Image Wall Clocks Min. 50% Off" [ref=e880] [cursor=pointer]:
            - /url: https://www.flipkart.com/all/~cs-0082a75b990faa4b37ade0f4f850e2af/pr?sid=arb,kjw,bm1&marketplace=FLIPKART&restrictLocale=true&BU=Mixed
            - img "Image" [ref=e890]
            - generic [ref=e893]:
              - generic [ref=e894]: Wall Clocks
              - generic [ref=e895]: Min. 50% Off
          - link "Image Appliance Covers Min. 50% Off" [ref=e900] [cursor=pointer]:
            - /url: https://www.flipkart.com/all/~cs-4b08408bf6a1039bba42174a54d352b4/pr?sid=jra,ixy,hqs&marketplace=FLIPKART&restrictLocale=true&BU=Mixed
            - img "Image" [ref=e910]
            - generic [ref=e913]:
              - generic [ref=e914]: Appliance Covers
              - generic [ref=e915]: Min. 50% Off
          - link "Image Mosquito Nets Min. 50% Off" [ref=e920] [cursor=pointer]:
            - /url: https://www.flipkart.com/all/~cs-c78b4ec8e16ed557c9a8a8da7fa4d261/pr?sid=jra,knw,i6y&marketplace=FLIPKART&restrictLocale=true&BU=Mixed
            - img "Image" [ref=e930]
            - generic [ref=e933]:
              - generic [ref=e934]: Mosquito Nets
              - generic [ref=e935]: Min. 50% Off
      - generic [ref=e945]:
        - generic [ref=e949]: Featured Brands
        - generic [ref=e952]:
          - generic [ref=e953]:
            - link "Image" [ref=e958] [cursor=pointer]:
              - /url: https://dl.flipkart.com/dl/nothing-phone-4a-black-256-gb/p/itm47712249513d4?pid=MOBHK7DDHT8VHYFZ&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InNvdXJjZUNvbnRlbnRUeXBlIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6InNvdXJjZUNvbnRlbnRUeXBlIiwiaW5mZXJlbmNlVHlwZSI6IlNDVCIsInZhbHVlIjoiQUQiLCJ2YWx1ZVR5cGUiOiJTSU5HTEVfVkFMVUVEIn19fX19&nnc=H0RH00CEPCEC_AD&BU=Mixed
              - img "Image" [ref=e961]
            - link "Image" [ref=e966] [cursor=pointer]:
              - /url: /food-products/breakfast-cereal/pr?sid=eat%2Ccpy&p%5B%5D=facets.brand%255B%255D%3DTrue%2BElements&sort=recency_desc&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InNvdXJjZUNvbnRlbnRUeXBlIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6InNvdXJjZUNvbnRlbnRUeXBlIiwiaW5mZXJlbmNlVHlwZSI6IlNDVCIsInZhbHVlIjoiQUQiLCJ2YWx1ZVR5cGUiOiJTSU5HTEVfVkFMVUVEIn19fX19&nnc=NK3NW7IHO2AY_AD&BU=Mixed
              - img "Image" [ref=e969]
            - link "Image" [ref=e974] [cursor=pointer]:
              - /url: /search?sid=kyh&p%5B%5D=facets.brand%255B%255D%3DPampers&sort=recency_desc&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InNvdXJjZUNvbnRlbnRUeXBlIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6InNvdXJjZUNvbnRlbnRUeXBlIiwiaW5mZXJlbmNlVHlwZSI6IlNDVCIsInZhbHVlIjoiQUQiLCJ2YWx1ZVR5cGUiOiJTSU5HTEVfVkFMVUVEIn19fX19&nnc=BVSZBEHSQPMR_AD&BU=Mixed
              - img "Image" [ref=e977]
            - link "Image" [ref=e982] [cursor=pointer]:
              - /url: /food-products/pr?sid=eat&p%5B%5D=facets.fulfilled_by%255B%255D%3DF-Assured&p%5B%5D=facets.brand%255B%255D%3DPintola&sort=recency_desc&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InNvdXJjZUNvbnRlbnRUeXBlIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6InNvdXJjZUNvbnRlbnRUeXBlIiwiaW5mZXJlbmNlVHlwZSI6IlNDVCIsInZhbHVlIjoiQUQiLCJ2YWx1ZVR5cGUiOiJTSU5HTEVfVkFMVUVEIn19fX19&nnc=TQEKO0A2JZME_AD&BU=Mixed
              - img "Image" [ref=e985]
            - link "Image" [ref=e990] [cursor=pointer]:
              - /url: /blue-star-2025-model-1-5-ton-5-split-inverter-ac/p/itmedf4eb4212631?pid=ACNHMH5ZPCHJEZUV&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InNvdXJjZUNvbnRlbnRUeXBlIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6InNvdXJjZUNvbnRlbnRUeXBlIiwiaW5mZXJlbmNlVHlwZSI6IlNDVCIsInZhbHVlIjoiQUQiLCJ2YWx1ZVR5cGUiOiJTSU5HTEVfVkFMVUVEIn19fX19&nnc=CHMQES1GROGB_AD&BU=Mixed
              - img "Image" [ref=e993]
            - link "Image" [ref=e998] [cursor=pointer]:
              - /url: /food-products/dry-fruit-nut-seed/dry-fruits/kesarco~brand/pr?sid=eat%2Cltb%2Cngb&marketplace=FLIPKART&p%5B%5D=facets.brand%255B%255D%3DKESARCO&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InNvdXJjZUNvbnRlbnRUeXBlIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6InNvdXJjZUNvbnRlbnRUeXBlIiwiaW5mZXJlbmNlVHlwZSI6IlNDVCIsInZhbHVlIjoiQUQiLCJ2YWx1ZVR5cGUiOiJTSU5HTEVfVkFMVUVEIn19fX19&nnc=WVPK83A3IZSQ_AD&BU=Mixed
              - img "Image" [ref=e1001]
          - button [ref=e1002]:
            - img [ref=e1003]
      - generic [ref=e1014]:
        - generic [ref=e1018]:
          - img "Image" [ref=e1021]
          - generic [ref=e1025]: On everybody's list
        - generic [ref=e1028]:
          - link "Image Exclusive Deal! From ₹89" [ref=e1033] [cursor=pointer]:
            - /url: /home-improvement/lawn-and-gardening/plants-and-planters/plant-containers/pr?sid=h1m%2Cum7%2Csd1%2Coyg&marketplace=FLIPKART&p%5B%5D=facets.rating%255B%255D%3D3%25E2%2598%2585%2B%2526%2Babove&sort=popularity&p%5B%5D=facets.price_range.from%3D89&p%5B%5D=facets.price_range.to%3DMax&hpid=STtawLuwcNR1mP-IJHyRoqp7_Hsxr70nj65vMAAFKlc%3D&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InZhbHVlQ2FsbG91dCI6eyJtdWx0aVZhbHVlZEF0dHJpYnV0ZSI6eyJrZXkiOiJ2YWx1ZUNhbGxvdXQiLCJpbmZlcmVuY2VUeXBlIjoiVkFMVUVfQ0FMTE9VVCIsInZhbHVlcyI6WyJGcm9tIOKCuTg5Il0sInZhbHVlVHlwZSI6Ik1VTFRJX1ZBTFVFRCJ9fSwiaGVyb1BpZCI6eyJzaW5nbGVWYWx1ZUF0dHJpYnV0ZSI6eyJrZXkiOiJoZXJvUGlkIiwiaW5mZXJlbmNlVHlwZSI6IlBJRCIsInZhbHVlIjoiUENTR1pSOEFXUVNKWUFLRCIsInZhbHVlVHlwZSI6IlNJTkdMRV9WQUxVRUQifX0sInRpdGxlIjp7Im11bHRpVmFsdWVkQXR0cmlidXRlIjp7ImtleSI6InRpdGxlIiwiaW5mZXJlbmNlVHlwZSI6IlRJVExFIiwidmFsdWVzIjpbIlBsYW50IENvbnRhaW5lcnMiXSwidmFsdWVUeXBlIjoiTVVMVElfVkFMVUVEIn19fX19&BU=Mixed
            - img "Image" [ref=e1043]
            - generic [ref=e1046]:
              - generic [ref=e1047]: Exclusive Deal!
              - generic [ref=e1048]: From ₹89
          - link "Image Best Deal Ever From ₹299" [ref=e1053] [cursor=pointer]:
            - /url: /wwe/0ye/n0l/~cs-5w30e1aic7/pr?sid=wwe%2C0ye%2Cn0l&collection-tab-name=Shoe+rack&pageCriteria=default&hpid=7nLVHb8ahpJ0oupEcdiEkqp7_Hsxr70nj65vMAAFKlc%3D&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InZhbHVlQ2FsbG91dCI6eyJtdWx0aVZhbHVlZEF0dHJpYnV0ZSI6eyJrZXkiOiJ2YWx1ZUNhbGxvdXQiLCJpbmZlcmVuY2VUeXBlIjoiVkFMVUVfQ0FMTE9VVCIsInZhbHVlcyI6WyJGcm9tIOKCuTI5OSJdLCJ2YWx1ZVR5cGUiOiJNVUxUSV9WQUxVRUQifX0sImhlcm9QaWQiOnsic2luZ2xlVmFsdWVBdHRyaWJ1dGUiOnsia2V5IjoiaGVyb1BpZCIsImluZmVyZW5jZVR5cGUiOiJQSUQiLCJ2YWx1ZSI6IlNIS0hKTkUzR05XRzQ2S0giLCJ2YWx1ZVR5cGUiOiJTSU5HTEVfVkFMVUVEIn19LCJ0aXRsZSI6eyJtdWx0aVZhbHVlZEF0dHJpYnV0ZSI6eyJrZXkiOiJ0aXRsZSIsImluZmVyZW5jZVR5cGUiOiJUSVRMRSIsInZhbHVlcyI6WyJTaG9lIFJhY2siXSwidmFsdWVUeXBlIjoiTVVMVElfVkFMVUVEIn19fX19&BU=Mixed
            - img "Image" [ref=e1063]
            - generic [ref=e1066]:
              - generic [ref=e1067]: Best Deal Ever
              - generic [ref=e1068]: From ₹299
          - link "Image Abstract Prints & more Min 50% Off" [ref=e1073] [cursor=pointer]:
            - /url: /clothing-and-accessories/topwear/tshirts/pr?sid=clo%2Cash%2Cank&p%5B%5D=facets.discount_range_v1%255B%255D%3D50%2525%2Bor%2Bmore&p%5B%5D=facets.trend_markers%3D1&param=34736&hpid=JqjQkqyztPNHRWG0uxOV-Kp7_Hsxr70nj65vMAAFKlc%3D&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InZhbHVlQ2FsbG91dCI6eyJtdWx0aVZhbHVlZEF0dHJpYnV0ZSI6eyJrZXkiOiJ2YWx1ZUNhbGxvdXQiLCJpbmZlcmVuY2VUeXBlIjoiVkFMVUVfQ0FMTE9VVCIsInZhbHVlcyI6WyJNaW4gNTAlIE9mZiJdLCJ2YWx1ZVR5cGUiOiJNVUxUSV9WQUxVRUQifX0sImhlcm9QaWQiOnsic2luZ2xlVmFsdWVBdHRyaWJ1dGUiOnsia2V5IjoiaGVyb1BpZCIsImluZmVyZW5jZVR5cGUiOiJQSUQiLCJ2YWx1ZSI6IlRTSEg4NkNOWk5ZN0pFWlEiLCJ2YWx1ZVR5cGUiOiJTSU5HTEVfVkFMVUVEIn19LCJ0aXRsZSI6eyJtdWx0aVZhbHVlZEF0dHJpYnV0ZSI6eyJrZXkiOiJ0aXRsZSIsImluZmVyZW5jZVR5cGUiOiJUSVRMRSIsInZhbHVlcyI6WyJTcG95bCBULXNoaXJ0cyJdLCJ2YWx1ZVR5cGUiOiJNVUxUSV9WQUxVRUQifX19fX0%3D&BU=Mixed
            - img "Image" [ref=e1083]
            - generic [ref=e1086]:
              - generic [ref=e1087]: Abstract Prints & more
              - generic [ref=e1088]: Min 50% Off
          - link "Image grab on deals From ₹199" [ref=e1093] [cursor=pointer]:
            - /url: /clo/8on/zpd/9og/~cs-89h029ryd9/pr?sid=clo%2C8on%2Czpd%2C9og&collection-tab-name=Sarees&pageCriteria=default&p%5B%5D=facets.price_range.from%3D199&p%5B%5D=facets.price_range.to%3DMax&param=89993&hpid=fvuM-wZBo4bvxZpCX8oLQKp7_Hsxr70nj65vMAAFKlc%3D&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InZhbHVlQ2FsbG91dCI6eyJtdWx0aVZhbHVlZEF0dHJpYnV0ZSI6eyJrZXkiOiJ2YWx1ZUNhbGxvdXQiLCJpbmZlcmVuY2VUeXBlIjoiVkFMVUVfQ0FMTE9VVCIsInZhbHVlcyI6WyJGcm9tIOKCuTE5OSJdLCJ2YWx1ZVR5cGUiOiJNVUxUSV9WQUxVRUQifX0sImhlcm9QaWQiOnsic2luZ2xlVmFsdWVBdHRyaWJ1dGUiOnsia2V5IjoiaGVyb1BpZCIsImluZmVyZW5jZVR5cGUiOiJQSUQiLCJ2YWx1ZSI6IlNBUkgzQUFQR05QVVJVWEEiLCJ2YWx1ZVR5cGUiOiJTSU5HTEVfVkFMVUVEIn19LCJ0aXRsZSI6eyJtdWx0aVZhbHVlZEF0dHJpYnV0ZSI6eyJrZXkiOiJ0aXRsZSIsImluZmVyZW5jZVR5cGUiOiJUSVRMRSIsInZhbHVlcyI6WyJTYXJlZXMiXSwidmFsdWVUeXBlIjoiTVVMVElfVkFMVUVEIn19fX19&BU=Mixed
            - img "Image" [ref=e1103]
            - generic [ref=e1106]:
              - generic [ref=e1107]: grab on deals
              - generic [ref=e1108]: From ₹199
      - generic [ref=e1112]: Hang on, loading content
      - generic [ref=e1124]:
        - generic [ref=e1125]: Flipkart - Your go-to place for Online Shopping
        - generic [ref=e1126]: +
      - contentinfo [ref=e1127]:
        - generic [ref=e1129]:
          - generic [ref=e1130]:
            - generic [ref=e1131]:
              - generic [ref=e1132]: ABOUT
              - link "Contact Us" [ref=e1133] [cursor=pointer]:
                - /url: /helpcentre?otracker=footer_navlinks
              - link "About Us" [ref=e1134] [cursor=pointer]:
                - /url: https://corporate.flipkart.net/corporate-home
              - link "Careers" [ref=e1135] [cursor=pointer]:
                - /url: https://www.flipkartcareers.com/?otracker=footer_navlinks
              - link "Flipkart Stories" [ref=e1136] [cursor=pointer]:
                - /url: http://stories.flipkart.com/?otracker=footer_navlinks
              - link "Press" [ref=e1137] [cursor=pointer]:
                - /url: http://stories.flipkart.com/category/top-stories/news/
              - link "Corporate Information" [ref=e1138] [cursor=pointer]:
                - /url: /corporate-information
            - generic [ref=e1139]:
              - generic [ref=e1140]: GROUP COMPANIES
              - link "Myntra" [ref=e1141] [cursor=pointer]:
                - /url: https://www.myntra.com/
              - link "Cleartrip" [ref=e1142] [cursor=pointer]:
                - /url: https://www.cleartrip.com/
              - link "Shopsy" [ref=e1143] [cursor=pointer]:
                - /url: https://www.shopsy.in
            - generic [ref=e1144]:
              - generic [ref=e1145]: HELP
              - link "Payments" [ref=e1146] [cursor=pointer]:
                - /url: /pages/payments
              - link "Shipping" [ref=e1147] [cursor=pointer]:
                - /url: /pages/shipping
              - link "Cancellation & Returns" [ref=e1148] [cursor=pointer]:
                - /url: /helpcentre?catalog=55c9c6edb000002e002c1701&view=CATALOG
              - link "FAQ" [ref=e1149] [cursor=pointer]:
                - /url: /helpcentre?catalog=55c9c8e2b0000023002c1702&view=CATALOG
            - generic [ref=e1150]:
              - generic [ref=e1151]: CONSUMER POLICY
              - link "Cancellation & Returns" [ref=e1152] [cursor=pointer]:
                - /url: /pages/returnpolicy?otracker=footer_navlinks
              - link "Terms Of Use" [ref=e1153] [cursor=pointer]:
                - /url: /pages/terms?otracker=footer_navlinks
              - link "Security" [ref=e1154] [cursor=pointer]:
                - /url: /pages/paymentsecurity?otracker=footer_navlinks
              - link "Privacy" [ref=e1155] [cursor=pointer]:
                - /url: /pages/privacypolicy?otracker=footer_navlinks
              - link "Sitemap" [ref=e1156] [cursor=pointer]:
                - /url: /sitemap?otracker=footer_navlinks
              - link "Grievance Redressal" [ref=e1157] [cursor=pointer]:
                - /url: /pages/grievance-redressal-mechanism?otracker=footer_navlinks
              - link "EPR Compliance" [ref=e1158] [cursor=pointer]:
                - /url: /pages/ewaste-compliance-tnc?otracker=footer_navlinks
              - link "FSSAI Food Safety Connect App" [ref=e1159] [cursor=pointer]:
                - /url: https://fssai.gov.in/cms/food-safety-connect.php
            - generic [ref=e1160]:
              - generic [ref=e1161]: "Mail Us:"
              - generic [ref=e1162]:
                - paragraph [ref=e1163]: Flipkart Internet Private Limited,
                - paragraph [ref=e1164]: Buildings Alyssa, Begonia &
                - paragraph [ref=e1165]: Clove Embassy Tech Village,
                - paragraph [ref=e1166]: Outer Ring Road, Devarabeesanahalli Village,
                - paragraph [ref=e1167]: Bengaluru, 560103,
                - paragraph [ref=e1168]: Karnataka, India
              - generic [ref=e1169]: "Social:"
              - generic [ref=e1170]:
                - link "Facebook" [ref=e1172] [cursor=pointer]:
                  - /url: https://www.facebook.com/flipkart
                  - img "Facebook" [ref=e1173]
                - link "Twitter" [ref=e1175] [cursor=pointer]:
                  - /url: https://www.twitter.com/flipkart
                  - img "Twitter" [ref=e1176]
                - link "YouTube" [ref=e1178] [cursor=pointer]:
                  - /url: https://www.youtube.com/flipkart
                  - img "YouTube" [ref=e1179]
                - link "Instagram" [ref=e1181] [cursor=pointer]:
                  - /url: https://www.instagram.com/flipkart
                  - img "Instagram" [ref=e1182]
            - generic [ref=e1183]:
              - generic [ref=e1184]: "Registered Office Address:"
              - generic [ref=e1185]:
                - paragraph [ref=e1186]: Flipkart Internet Private Limited,
                - paragraph [ref=e1187]: Buildings Alyssa, Begonia &
                - paragraph [ref=e1188]: Clove Embassy Tech Village,
                - paragraph [ref=e1189]: Outer Ring Road, Devarabeesanahalli Village,
                - paragraph [ref=e1190]: Bengaluru, 560103,
                - paragraph [ref=e1191]: Karnataka, India
                - paragraph [ref=e1192]: "CIN : U51109KA2012PTC066107"
                - paragraph
                - paragraph [ref=e1193]:
                  - text: "Telephone:"
                  - link "044-45614700" [ref=e1194] [cursor=pointer]:
                    - /url: tel:044-45614700
                  - text: /
                  - link "044-67415800" [ref=e1195] [cursor=pointer]:
                    - /url: tel:044-67415800
          - generic [ref=e1196]:
            - generic [ref=e1197]:
              - img "Become a Seller" [ref=e1198]
              - link "Become a Seller" [ref=e1199] [cursor=pointer]:
                - /url: https://seller.flipkart.com/?utm_source=fkwebsite&utm_medium=websitedirect
            - generic [ref=e1200]:
              - img "Advertise" [ref=e1201]
              - generic "Advertise" [ref=e1202]
            - generic [ref=e1203]:
              - img "Gift Cards" [ref=e1204]
              - link "Gift Cards" [ref=e1205] [cursor=pointer]:
                - /url: /the-gift-card-store?otracker=footer_navlinks
            - generic [ref=e1206]:
              - img "Help Center" [ref=e1207]
              - link "Help Center" [ref=e1208] [cursor=pointer]:
                - /url: /helpcentre?otracker=footer_navlinks
            - generic [ref=e1209]: © 2007-2026 Flipkart.com
            - img "Payment methods"
  - contentinfo
  - generic [ref=e1211]:
    - button "✕" [ref=e1212] [cursor=pointer]
    - generic [ref=e1214]:
      - generic [ref=e1215]:
        - text: Login
        - paragraph [ref=e1216]: Get access to your Orders, Wishlist and Recommendations
      - generic [ref=e1219]:
        - generic [ref=e1220]:
          - textbox [active] [ref=e1221]
          - generic: Enter Email/Mobile number
        - generic [ref=e1222]:
          - text: By continuing, you agree to Flipkart's
          - link "Terms of Use" [ref=e1223] [cursor=pointer]:
            - /url: /pages/terms
          - text: and
          - link "Privacy Policy" [ref=e1224] [cursor=pointer]:
            - /url: /pages/privacypolicy
          - text: .
        - button "Request OTP" [ref=e1226] [cursor=pointer]
        - link "New to Flipkart? Create an account" [ref=e1228] [cursor=pointer]:
          - /url: /account/login?signup=true
```

# Test source

```ts
  1   | // This test demonstrates how to handle autosuggest dropdowns in Playwright.
  2   | // The test navigates to Flipkart, enters a search term, captures the suggested options, 
  3   | // and selects a specific option from the dropdown.
  4   | import { test, expect, Locator } from "@playwright/test"
  5   | 
  6   | test("Autosuggest dropdown", async ({ page }) => {
  7   | 
  8   |     await page.goto("https://www.flipkart.com/");
  9   | 
> 10  |     await page.locator("input[name='q']").fill("smart");  // Search text
      |                                           ^ Error: locator.fill: Error: strict mode violation: locator('input[name=\'q\']') resolved to 2 elements:
  11  |     await page.waitForTimeout(5000);
  12  | 
  13  |     // Get all the suggested options --> Ctrl+Shift+P  on DOM -->emulate focused page
  14  |     const options: Locator = page.locator("ul>li");
  15  | 
  16  |     const count = await options.count();
  17  |     console.log("Number of suggested options:", count);  //8
  18  | 
  19  |     // printing all the suggested options in the console
  20  |     console.log("5 th option:", await options.nth(5).innerText());
  21  |     console.log("Printing all the auto suggestions.....")
  22  |     for (let i = 0; i < count; i++) {
  23  |         //console.log(await options.nth(i).innerText());
  24  |         console.log(await options.nth(i).textContent());
  25  |     }
  26  | 
  27  |     //select/click on the smartphone option
  28  |     for (let i = 0; i < count; i++) {
  29  |         const text = await options.nth(i).innerText();
  30  |         if (text === 'smartphone') {
  31  |             options.nth(i).click();
  32  |             break;
  33  |         }
  34  | 
  35  |     }
  36  | 
  37  |     await page.waitForTimeout(3000);
  38  | 
  39  | })
  40  | 
  41  | test('Booking.com Date Picker Test - Check-in and Check-out', async ({ page }) => {
  42  |   await page.goto('https://www.booking.com/');
  43  | 
  44  |   // Click on the date picker field to open calendar
  45  |   await page.getByTestId('searchbox-dates-container').click();
  46  | 
  47  |   // ==== Check-in Date Selection ====
  48  |   let checkinYear: string = "2026";
  49  |   let checkinMonth: string = "June";
  50  |   let checkinDay: string = "20";
  51  | 
  52  |   // Navigate through the calendar to find the desired check-in month and year
  53  |   while (true) {
  54  |     const checkInMonthYear = await page.locator("h3[aria-live='polite']").nth(0).innerText();
  55  |     const currentMonth = checkInMonthYear.split(" ")[0];    //February 2026
  56  |     const currentYear = checkInMonthYear.split(" ")[1];
  57  | 
  58  |     if (currentMonth === checkinMonth && currentYear === checkinYear) {
  59  |        break;
  60  |     } 
  61  |     else {
  62  |       await page.locator('button[aria-label="Next month"]').click();
  63  |     }
  64  |   }
  65  |   // Select the specific check-in date
  66  |   let allDates = await page.locator('table.b8fcb0c66a tbody').nth(0).locator('td').all();
  67  |   let checkinDateSelected = false;
  68  | 
  69  |   for (let date of allDates) {
  70  |     const dateText = await date.innerText();
  71  |     if (dateText === checkinDay) {
  72  |       await date.click();
  73  |       checkinDateSelected = true;
  74  |       break;
  75  |     }
  76  |   }
  77  | 
  78  |   // Assertion to confirm check-in date was selected
  79  |   expect(checkinDateSelected).toBeTruthy();
  80  | 
  81  |   // ==== Check-out Date Selection ====
  82  |   let checkoutYear: string = "2026";
  83  |   let checkoutMonth: string = "July";
  84  |   let checkoutDay: string = "25";
  85  | 
  86  |   // Navigate to the required check-out month and year
  87  |   while (true) {
  88  |     const checkOutMonthYear = await page.locator("h3[aria-live='polite']").nth(1).innerText();
  89  |     const currentMonth = checkOutMonthYear.split(" ")[0];
  90  |     const currentYear = checkOutMonthYear.split(" ")[1];
  91  | 
  92  |     if (currentMonth === checkoutMonth && currentYear === checkoutYear) {
  93  |       break;
  94  |     } else {
  95  |       await page.locator('button[aria-label="Next month"]').click();
  96  |     }
  97  |   }
  98  |   // Select the specific check-out date
  99  |   allDates = await page.locator('table.b8fcb0c66a tbody').nth(1).locator('td').all();
  100 |   let checkoutDateSelected = false;
  101 | 
  102 |   for (let date of allDates) {
  103 |     const dateText = await date.innerText();
  104 |     if (dateText === checkoutDay) {
  105 |       await date.click();
  106 |       checkoutDateSelected = true;
  107 |       break;
  108 |     }
  109 |   }
  110 |   // Assertion to confirm check-out date was selected
```