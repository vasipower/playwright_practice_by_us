const {test, expect} =require('@playwright/test');
const { resolve } = require('node:dns');




test('Handle Simple Alert-alert will appear after 5 seconds',async({ page }) => {
    
await page.goto("https://demoqa.com/alerts");

let alerttxt='';

const alertHandle=new Promise((resolve) => {
page.once('dialog',async (dialog) => {
console.log(dialog.message());
alerttxt=dialog.message();
await page.waitForTimeout(5000);
await dialog.accept();
resolve();

});
});



await page.locator('#timerAlertButton').click();
await page.waitForTimeout(5000);
await alertHandle;
await page.waitForTimeout(5000);
expect(alerttxt).toBe('This alert appeared after 5 seconds');




});



