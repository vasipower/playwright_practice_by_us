# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: e2etestflow.spec.js >> E2E flow test
- Location: tests/e2etestflow.spec.js:11:1

# Error details

```
TypeError: CP.getPriceInCartPage is not a function
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e4]:
    - banner [ref=e5]:
      - generic [ref=e6]:
        - generic [ref=e7]:
          - button "Open Menu" [ref=e8] [cursor=pointer]
          - img "Open Menu" [ref=e9]
        - generic [ref=e10]: Swag Labs
        - button "Cart, 1 items" [ref=e13]:
          - generic [ref=e14]: "1"
      - generic [ref=e15]: Your Cart
    - main [ref=e17]:
      - generic [ref=e18]:
        - generic [ref=e19]:
          - generic [ref=e20]: QTY
          - generic [ref=e21]: Description
          - generic [ref=e22]:
            - generic [ref=e23]: "1"
            - generic [ref=e24]:
              - button "View details for Sauce Labs Backpack" [ref=e25] [cursor=pointer]:
                - generic [ref=e26]: Sauce Labs Backpack
              - generic [ref=e27]: carry.allTheThings() with the sleek, streamlined Sly Pack that melds uncompromising style with unequaled laptop and tablet protection.
              - generic [ref=e28]:
                - generic [ref=e29]: $29.99
                - button "Remove" [ref=e30] [cursor=pointer]
        - generic [ref=e31]:
          - button "Continue Shopping" [ref=e32] [cursor=pointer]
          - button "Checkout" [ref=e33] [cursor=pointer]
  - contentinfo [ref=e34]:
    - list [ref=e35]:
      - listitem [ref=e36]:
        - link "X" [ref=e37] [cursor=pointer]:
          - /url: https://x.com/saucelabs
      - listitem [ref=e38]:
        - link "Facebook" [ref=e39] [cursor=pointer]:
          - /url: https://www.facebook.com/saucelabs
      - listitem [ref=e40]:
        - link "LinkedIn" [ref=e41] [cursor=pointer]:
          - /url: https://www.linkedin.com/company/sauce-labs/
    - generic [ref=e42]: © 2026 Sauce Labs. All Rights Reserved. Terms of Service | Privacy Policy
```

# Test source

```ts
  1  | const {test, expect} =require('@playwright/test')
  2  | const { LoginPage } = require('../pages/loginpage');
  3  | const {ProductPage}=require('../pages/productpage');
  4  | const {CheckoutPage}=require('../pages/checkoutpage');
  5  | const fs=require('fs');
  6  | const path = require('path');
  7  | const{ propertiesReader}= require('properties-reader');
  8  | const properties= propertiesReader({sourceFile:path.join(__dirname,'../config.properties')});
  9  | 
  10 | 
  11 | test('E2E flow test',async({ page }) => {
  12 |     
  13 | 
  14 | 
  15 | const LP =new LoginPage(page);
  16 | const PP=new ProductPage(page);
  17 | const CP=new CheckoutPage(page); 
  18 | 
  19 | 
  20 | await page.goto(properties.get('url'));
  21 | 
  22 | 
  23 | //await loginPage.login(properties.get('username'),properties.get('password'));
  24 | await LP.loginMethod(properties.get('username'),properties.get('password'));
  25 | await page.waitForTimeout(5000);
  26 | console.log('Able to login ')
  27 | 
  28 | await PP.selectBackpack();
  29 | console.log('Able to Navigate to Product Details Page ')
  30 | 
  31 | const originalPrice=await PP.getPrice();
  32 | await PP.addToCart();
  33 | await PP.goToCart();
  34 | 
  35 | 
  36 | await page.waitForTimeout(5000);
  37 | 
> 38 | const PriceInCheckoutPage=await CP.getPriceInCartPage();
     |                                    ^ TypeError: CP.getPriceInCartPage is not a function
  39 | await expect(PriceInCheckoutPage).toBe(originalPrice);
  40 | console.log('Able to verify tge price ')
  41 | await page.waitForTimeout(5000);
  42 | 
  43 | await CP.checkoutBtnClick();
  44 | 
  45 | 
  46 | await CP.fillInfo(properties.get('firstname'),properties.get('lastname'),properties.get(zipcode))
  47 | await page.waitForTimeout(5000);
  48 | console.log('Able to naviagte to cart completion screen ')
  49 | 
  50 | 
  51 | });
  52 | 
  53 | 
  54 | 
  55 | 
```