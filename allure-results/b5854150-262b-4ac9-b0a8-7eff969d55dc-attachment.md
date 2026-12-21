# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: e2etestflow.spec.js >> E2E flow test
- Location: tests/e2etestflow.spec.js:11:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.waitForResponse: Test timeout of 30000ms exceeded.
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
  14 | console.log('Able to login ')
  15 | const LP =new LoginPage(page);
  16 | const PP=new ProductPage(page);
  17 | const CP=new CheckoutPage(page); 
  18 | 
  19 | 
  20 | //await page.goto(properties.get('url'));
  21 | await page.goto(properties.get('url'),{waitUntil:'networkidle'});
  22 | //await page.goto("https://www.saucedemo.com/",{waitUntil:'networkidle'});
  23 | 
  24 | //await loginPage.login(properties.get('username'),properties.get('password'));
  25 | await LP.loginMethod(properties.get('username'),properties.get('password'));
  26 | //await page.waitForTimeout(5000);
  27 | console.log('Able to login ')
  28 | 
  29 | await PP.selectBackpack();
  30 | console.log('Able to Navigate to Product Details Page ')
  31 | 
  32 | const originalPrice=await PP.getPrice();
  33 | await PP.addToCart();
  34 | await PP.goToCart();
  35 | 
> 36 | await page.waitForResponse(Response=>Response.url().includes('cart')&& Response.status()===200);
     |            ^ Error: page.waitForResponse: Test timeout of 30000ms exceeded.
  37 | 
  38 | //await page.waitForTimeout(5000);
  39 | 
  40 | const PriceInCheckoutPage=await CP.getPriceInCartPage();
  41 | await expect(PriceInCheckoutPage).toBe(originalPrice);
  42 | console.log('Able to verify tge price ')
  43 | 
  44 | 
  45 | await CP.clickOnCheckoutBtn();
  46 | 
  47 | 
  48 | await CP.fillInfo(properties.get('firstname'),properties.get('lastname'),properties.get('zipcode'))
  49 | 
  50 | console.log('Able to naviagte to cart completion screen ')
  51 | 
  52 | const overviewPagePrice=await CP.getPriceInCartPage();
  53 | await expect(overviewPagePrice).toBe(originalPrice);
  54 | 
  55 | await CP.clickOnfinishBtn();
  56 | const headerTxt= page.locator('.complete-header')
  57 | //await expect(headerTxt).toHaveText('Thank you for your order!')
  58 | await expect(headerTxt).toHaveText(properties.get('successmessage'))
  59 | console.log('Able to complete the flow  ')
  60 | });
  61 | 
  62 | 
  63 | 
  64 | 
```