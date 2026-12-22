const {test, expect} =require('@playwright/test')




test('Basic Test -login to a website',async({ page }) => {
    
await page.goto("https://demoqa.com/automation-practice-form");



const firstname="vasista";
const mobile="1100112123";

await page.locator('input#firstName').fill(firstname);
await page.locator('input#userNumber').fill(mobile);
await page.waitForTimeout(5000);


})