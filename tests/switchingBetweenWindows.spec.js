const {test, expect} =require('@playwright/test')




test('Handle switching between tabs',async({browser}) => {
    

const cont1=await browser.newContext();
const cont2=await browser.newContext();

const page1=await cont1.newPage();
const page2=await cont2.newPage();


await page1.waitForTimeout(5000);
await page1.goto("https://www.google.com/");
await page2.waitForTimeout(5000);
await page2.goto("https://www.facebook.com/");
await page2.waitForTimeout(5000);

await page1.bringToFront();

await page1.waitForTimeout(5000);

await page2.bringToFront();
await page2.waitForTimeout(5000);

});



