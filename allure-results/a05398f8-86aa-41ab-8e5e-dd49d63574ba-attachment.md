# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: e2etestflow.spec.js >> E2E flow test
- Location: tests/e2etestflow.spec.js:11:1

# Error details

```
TypeError: LoginPage is not a constructor
```

# Test source

```ts
  1  | const {test, expect} =require('@playwright/test')
  2  | const {LoginPage}=require('../pages/loginpage');
  3  | const {ProductPage}=require('../pages/productpage');
  4  | 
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
> 15 | const loginPage =new LoginPage(page);
     |                  ^ TypeError: LoginPage is not a constructor
  16 | const productPage =new ProductPage(page);
  17 | 
  18 | 
  19 | await page.goto(properties.get('url'));
  20 | loginPage.login(properties.get('username'),properties.get('password'));
  21 | 
  22 | console.log('Able to login ')
  23 | 
  24 | });
  25 | 
  26 | 
  27 | 
  28 | 
```