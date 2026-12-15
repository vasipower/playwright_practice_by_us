const {test, expect} =require('@playwright/test')




test.only('handlingHTTPErrors',async({ page }) => {
    
await page.goto("https://expired.badssl.com/");

const title=await page.title();
console.log('title ->>>'+title)


});






