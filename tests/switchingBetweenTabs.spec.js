const {test, expect} =require('@playwright/test')




test('Handle switching between tabs',async({ page ,context}) => {
    
await page.goto("https://www.google.com/");


const page2=await context.newPage();
await page2.goto('https://www.facebook.com/')


await expect(page).toHaveTitle('Google')
await expect(page2).toHaveTitle(/Facebook/)


await page.bringToFront();

await expect(page).toHaveTitle('Google')
await page.waitForTimeout(5000);
await page2.bringToFront();
await expect(page2).toHaveTitle(/Facebook/)
await page2.waitForTimeout(5000);

});



