# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: duplicate.spec.js >> E2E flow test
- Location: tests/duplicate.spec.js:19:1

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
  11 | 
  12 | 
  13 | 
  14 | test.afterAll(async()=>{
  15 | 
  16 | console.log('execution is completed')
  17 | });
  18 | 
  19 | test('E2E flow test',async({ page }) => {
  20 | 
  21 | 
  22 |     const  LP =new LoginPage(page); 
  23 |     const  PP=new ProductPage(page);
  24 |    const  CP=new CheckoutPage(page); 
  25 | 
  26 | await page.goto(properties.get('url'));
  27 | await LP.loginMethod(properties.get('username'),properties.get('password'));
  28 |    console.log('execution is started before each--->>>>>')
  29 | 
  30 | await PP.selectBackpack();
  31 | console.log('Able to Navigate to Product Details Page--->>>>>');
  32 | 
  33 | const originalPrice=await PP.getPrice();
  34 | await PP.addToCart();
  35 | 
  36 | 
  37 | 
  38 | //const responsePromise = page.waitForResponse(res => res.url().includes('cart') && res.status() === 200);
  39 | //await inventoryPage.cartIcon.click(); 
  40 | //await PP.goToCart();
  41 | //await responsePromise;
  42 | 
  43 | 
  44 | 
  45 | await Promise.all([
> 46 |         page.waitForResponse(res => 
     |              ^ Error: page.waitForResponse: Test timeout of 30000ms exceeded.
  47 |             res.url().includes('/cart.html') && 
  48 |             res.request().resourceType() === 'document' && 
  49 |             res.status() === 200
  50 |         ),
  51 |        PP.goToCart()
  52 |     ]);
  53 | 
  54 | //  await Promise.all([
  55 | // page.waitForURL('**/cart.html'), PP.goToCart()
  56 | 
  57 | //       ]);
  58 | 
  59 | const PriceInCheckoutPage=await CP.getPriceInCartPage();
  60 | await expect(PriceInCheckoutPage).toBe(originalPrice);
  61 | console.log('Able to verify tge price ')
  62 | 
  63 | 
  64 | await CP.clickOnCheckoutBtn();
  65 | 
  66 | 
  67 | await CP.fillInfo(properties.get('firstname'),properties.get('lastname'),properties.get('zipcode'))
  68 | 
  69 | console.log('Able to naviagte to cart completion screen ')
  70 | 
  71 | const overviewPagePrice=await CP.getPriceInCartPage();
  72 | await expect(overviewPagePrice).toBe(originalPrice);
  73 | 
  74 | await CP.clickOnfinishBtn();
  75 | const headerTxt= page.locator('.complete-header')
  76 | //await expect(headerTxt).toHaveText('Thank you for your order!')
  77 | await expect(headerTxt).toHaveText(properties.get('successmessage'))
  78 | console.log('Able to complete the flow  ')
  79 | });
  80 | 
  81 | 
  82 | 
  83 | // test('E2E flow test for 2nd test case',async({ page }) => {
  84 | 
  85 | //   //  await page.waitForTimeout(5000);
  86 | 
  87 | // console.log('execution is  for 2nd test case --->>>>>')
  88 | 
  89 | //     });
```