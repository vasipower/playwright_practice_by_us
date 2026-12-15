# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: extension.spec.js >> Handle checkbox
- Location: tests/extension.spec.js:6:6

# Error details

```
TypeError: page.goto is not a function
```

# Test source

```ts
  1  | const {test, expect, chromium} =require('@playwright/test')
  2  | 
  3  | 
  4  | 
  5  | 
  6  | test.only('Handle checkbox',async() => {
  7  | 
  8  | 
  9  | const pathofExt='/Users/user/Downloads/selectors_unpacked';
  10 | 
  11 | const context=await chromium.launchPersistentContext('',{
  12 | 
  13 | args: [
  14 | 
  15 |  `--disable-extensions-except=${pathofExt}`,
  16 |       `--load-extension=${pathofExt}`,
  17 | ] 
  18 | 
  19 | });
  20 | 
  21 | const page=context.newPage();
  22 |     
> 23 | await page.goto("https://practice.expandtesting.com/checkboxes");
     |            ^ TypeError: page.goto is not a function
  24 | 
  25 | await page.waitForTimeout(5000);
  26 | 
  27 | 
  28 | })
```