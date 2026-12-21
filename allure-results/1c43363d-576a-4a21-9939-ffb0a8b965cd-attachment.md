# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: e2etestflow.spec.js >> E2E flow test for 2nd test case
- Location: tests/e2etestflow.spec.js:79:1

# Error details

```
ReferenceError: page is not defined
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
  13 | test.beforeEach(async()=>{
  14 | 
> 15 |      LP =new LoginPage(page); 
     |                        ^ ReferenceError: page is not defined
  16 |      PP=new ProductPage(page);
  17 |     CP=new CheckoutPage(page); 
  18 | 
  19 | //await LP.loginMethod(properties.get('username'),properties.get('password'));
  20 |    console.log('execution is started--->>>>>')
  21 | });
  22 | 
  23 | 
  24 | test.afterAll(async()=>{
  25 | 
  26 | console.log('execution is completed')
  27 | });
  28 | 
  29 | test('E2E flow test',async({ page }) => {
  30 |     
  31 | 
  32 | // console.log('Able to login ')
  33 | // const LP =new LoginPage(page);
  34 | // const PP=new ProductPage(page);
  35 | // const CP=new CheckoutPage(page); 
  36 | 
  37 | 
  38 | await page.goto(properties.get('url'));
  39 | //await page.goto(properties.get('url'),{waitUntil:'networkidle'});
  40 | //await page.goto("https://www.saucedemo.com/",{waitUntil:'networkidle'});
  41 | 
  42 | //await loginPage.login(properties.get('username'),properties.get('password'));
  43 | await LP.loginMethod(properties.get('username'),properties.get('password'));
  44 | //await page.waitForTimeout(5000);
  45 | console.log('Able to login ')
  46 | 
  47 | await PP.selectBackpack();
  48 | console.log('Able to Navigate to Product Details Page--->>>>>');
  49 | 
  50 | const originalPrice=await PP.getPrice();
  51 | await PP.addToCart();
  52 | await PP.goToCart();
  53 | 
  54 | 
  55 | const PriceInCheckoutPage=await CP.getPriceInCartPage();
  56 | await expect(PriceInCheckoutPage).toBe(originalPrice);
  57 | console.log('Able to verify tge price ')
  58 | 
  59 | 
  60 | await CP.clickOnCheckoutBtn();
  61 | 
  62 | 
  63 | await CP.fillInfo(properties.get('firstname'),properties.get('lastname'),properties.get('zipcode'))
  64 | 
  65 | console.log('Able to naviagte to cart completion screen ')
  66 | 
  67 | const overviewPagePrice=await CP.getPriceInCartPage();
  68 | await expect(overviewPagePrice).toBe(originalPrice);
  69 | 
  70 | await CP.clickOnfinishBtn();
  71 | const headerTxt= page.locator('.complete-header')
  72 | //await expect(headerTxt).toHaveText('Thank you for your order!')
  73 | await expect(headerTxt).toHaveText(properties.get('successmessage'))
  74 | console.log('Able to complete the flow  ')
  75 | });
  76 | 
  77 | 
  78 | 
  79 | test('E2E flow test for 2nd test case',async({ page }) => {
  80 | 
  81 | 
  82 | console.log('execution is  for 2nd test case --->>>>>')
  83 | 
  84 |     });
```