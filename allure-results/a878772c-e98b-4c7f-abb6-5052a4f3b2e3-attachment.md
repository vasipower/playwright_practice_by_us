# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: e2etestflow.spec.js >> E2E flow test
- Location: tests/e2etestflow.spec.js:12:1

# Error details

```
TypeError: loginPage.login is not a function
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e4]: Swag Labs
  - main [ref=e5]:
    - form "Login" [ref=e9]:
      - textbox "Username" [ref=e11]
      - textbox "Password" [ref=e13]
      - button "Login" [ref=e15] [cursor=pointer]
    - generic [ref=e17]:
      - generic [ref=e18]:
        - heading "Accepted usernames are:" [level=4] [ref=e19]
        - text: standard_userlocked_out_userproblem_userperformance_glitch_usererror_uservisual_user
      - generic [ref=e20]:
        - heading "Password for all users:" [level=4] [ref=e21]
        - text: secret_sauce
```

# Test source

```ts
  1  | const {test, expect} =require('@playwright/test')
  2  | //const {LoginPage}=require('../pages/LoginPage');
  3  | const { LoginPage } = require('../pages/loginpage');
  4  | const {ProductPage}=require('../pages/productpage');
  5  | 
  6  | const fs=require('fs');
  7  | const path = require('path');
  8  | const{ propertiesReader}= require('properties-reader');
  9  | const properties= propertiesReader({sourceFile:path.join(__dirname,'../config.properties')});
  10 | 
  11 | 
  12 | test('E2E flow test',async({ page }) => {
  13 |     
  14 | 
  15 | 
  16 | const loginPage =new LoginPage(page);
  17 | const productPage =new ProductPage(page);
  18 | 
  19 | 
  20 | await page.goto(properties.get('url'));
> 21 | loginPage.login(properties.get('username'),properties.get('password'));
     |           ^ TypeError: loginPage.login is not a function
  22 | 
  23 | console.log('Able to login ')
  24 | 
  25 | });
  26 | 
  27 | 
  28 | 
  29 | 
```