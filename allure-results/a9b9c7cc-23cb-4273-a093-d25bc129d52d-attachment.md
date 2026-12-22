# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: e2etestflow.spec.js >> E2E flow test
- Location: tests/e2etestflow.spec.js:30:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.waitForResponse: Test timeout of 30000ms exceeded.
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
  37 | 
  38 | 
  39 | 
> 40 | const responsePromise = page.waitForResponse(res => res.url().includes('cart') && res.status() === 200);
     |                              ^ Error: page.waitForResponse: Test timeout of 30000ms exceeded.
  41 | 
  42 | //await inventoryPage.cartIcon.click(); 
  43 | await PP.goToCart();
  44 | await responsePromise;
  45 | 
  46 | const PriceInCheckoutPage=await CP.getPriceInCartPage();
  47 | await expect(PriceInCheckoutPage).toBe(originalPrice);
  48 | console.log('Able to verify tge price ')
  49 | 
  50 | 
  51 | await CP.clickOnCheckoutBtn();
  52 | 
  53 | 
  54 | await CP.fillInfo(properties.get('firstname'),properties.get('lastname'),properties.get('zipcode'))
  55 | 
  56 | console.log('Able to naviagte to cart completion screen ')
  57 | 
  58 | const overviewPagePrice=await CP.getPriceInCartPage();
  59 | await expect(overviewPagePrice).toBe(originalPrice);
  60 | 
  61 | await CP.clickOnfinishBtn();
  62 | const headerTxt= page.locator('.complete-header')
  63 | //await expect(headerTxt).toHaveText('Thank you for your order!')
  64 | await expect(headerTxt).toHaveText(properties.get('successmessage'))
  65 | console.log('Able to complete the flow  ')
  66 | });
  67 | 
  68 | 
  69 | 
  70 | test('E2E flow test for 2nd test case',async({ page }) => {
  71 | 
  72 |     await page.waitForTimeout(5000);
  73 | 
  74 | console.log('execution is  for 2nd test case --->>>>>')
  75 | 
  76 |     });
```