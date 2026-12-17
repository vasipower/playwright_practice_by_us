# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: e2etestflow.spec.js >> E2E flow test
- Location: tests/e2etestflow.spec.js:11:1

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: "Thank you for your order!"
Received: undefined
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
        - button "Cart, empty" [ref=e13]
      - generic [ref=e14]: "Checkout: Complete!"
    - main [ref=e16]:
      - img "Pony Express"
      - heading "Thank you for your order!" [level=2] [ref=e17]
      - generic [ref=e18]: Your order has been dispatched, and will arrive just as fast as the pony can get there!
      - generic [ref=e19]:
        - button "Back Home" [ref=e20] [cursor=pointer]
        - button "Generate PDF order" [ref=e21] [cursor=pointer]
  - contentinfo [ref=e22]:
    - list [ref=e23]:
      - listitem [ref=e24]:
        - link "X" [ref=e25] [cursor=pointer]:
          - /url: https://x.com/saucelabs
      - listitem [ref=e26]:
        - link "Facebook" [ref=e27] [cursor=pointer]:
          - /url: https://www.facebook.com/saucelabs
      - listitem [ref=e28]:
        - link "LinkedIn" [ref=e29] [cursor=pointer]:
          - /url: https://www.linkedin.com/company/sauce-labs/
    - generic [ref=e30]: © 2026 Sauce Labs. All Rights Reserved. Terms of Service | Privacy Policy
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
  38 | const PriceInCheckoutPage=await CP.getPriceInCartPage();
  39 | await expect(PriceInCheckoutPage).toBe(originalPrice);
  40 | console.log('Able to verify tge price ')
  41 | await page.waitForTimeout(5000);
  42 | 
  43 | await CP.clickOnCheckoutBtn();
  44 | 
  45 | 
  46 | await CP.fillInfo(properties.get('firstname'),properties.get('lastname'),properties.get('zipcode'))
  47 | await page.waitForTimeout(5000);
  48 | console.log('Able to naviagte to cart completion screen ')
  49 | 
  50 | const overviewPagePrice=await CP.getPriceInCartPage();
  51 | await expect(overviewPagePrice).toBe(originalPrice);
  52 | await page.waitForTimeout(5000);
  53 | await CP.clickOnfinishBtn();
  54 | 
  55 | const headerTxt=await CP.getcompleteHeaderTxt();
  56 | 
  57 | 
> 58 | await expect(headerTxt).toBe('Thank you for your order!')
     |                         ^ Error: expect(received).toBe(expected) // Object.is equality
  59 | await page.waitForTimeout(5000);
  60 | console.log('Able to complete the flow  ')
  61 | });
  62 | 
  63 | 
  64 | 
  65 | 
```