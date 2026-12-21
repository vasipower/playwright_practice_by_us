# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: e2etestflow.spec.js >> E2E flow test
- Location: tests/e2etestflow.spec.js:30:1

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator: locator('.complete-header1')
Expected: "Thank you for your order!"
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toHaveText" locator('.complete-header1') with timeout 5000ms
  - waiting for locator('.complete-header1')

```

```yaml
- banner:
  - button "Open Menu"
  - img "Open Menu"
  - text: Swag Labs
  - button "Cart, empty"
  - text: "Checkout: Complete!"
- main:
  - img "Pony Express"
  - heading "Thank you for your order!" [level=2]
  - text: Your order has been dispatched, and will arrive just as fast as the pony can get there!
  - button "Back Home"
  - button "Generate PDF order"
- contentinfo:
  - list:
    - listitem:
      - link "X":
        - /url: https://x.com/saucelabs
    - listitem:
      - link "Facebook":
        - /url: https://www.facebook.com/saucelabs
    - listitem:
      - link "LinkedIn":
        - /url: https://www.linkedin.com/company/sauce-labs/
  - text: © 2026 Sauce Labs. All Rights Reserved. Terms of Service | Privacy Policy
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
  11 | let LP,PP,CP;
  12 | 
  13 | test.beforeEach(async({page})=>{
  14 | 
  15 |      LP =new LoginPage(page); 
  16 |      PP=new ProductPage(page);
  17 |     CP=new CheckoutPage(page); 
  18 | 
  19 | await page.goto(properties.get('url'));
  20 | await LP.loginMethod(properties.get('username'),properties.get('password'));
  21 |    console.log('execution is started before each--->>>>>')
  22 | });
  23 | 
  24 | 
  25 | test.afterAll(async()=>{
  26 | 
  27 | console.log('execution is completed')
  28 | });
  29 | 
  30 | test('E2E flow test',async({ page }) => {
  31 | 
  32 | await PP.selectBackpack();
  33 | console.log('Able to Navigate to Product Details Page--->>>>>');
  34 | 
  35 | const originalPrice=await PP.getPrice();
  36 | await PP.addToCart();
  37 | await PP.goToCart();
  38 | 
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
  56 | const headerTxt= page.locator('.complete-header1')
  57 | //await expect(headerTxt).toHaveText('Thank you for your order!')
> 58 | await expect(headerTxt).toHaveText(properties.get('successmessage'))
     |                         ^ Error: expect(locator).toHaveText(expected) failed
  59 | console.log('Able to complete the flow  ')
  60 | });
  61 | 
  62 | 
  63 | 
  64 | // test('E2E flow test for 2nd test case',async({ page }) => {
  65 | 
  66 | //     await page.waitForTimeout(5000);
  67 | 
  68 | // console.log('execution is  for 2nd test case --->>>>>')
  69 | 
  70 | //     });
```