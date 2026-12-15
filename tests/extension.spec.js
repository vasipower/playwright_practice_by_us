const {test, expect, chromium} =require('@playwright/test')




test.only('Handle checkbox',async() => {


const pathofExt='/Users/user/Downloads/selectors_unpacked';

const context=await chromium.launchPersistentContext('',{
headless:false,

args: [

 `--disable-extensions-except=${pathofExt}`,
      `--load-extension=${pathofExt}`,
] 

});

const page=await context.newPage();
    
await page.goto("https://practice.expandtesting.com/checkboxes");

await page.waitForTimeout(10000);


})