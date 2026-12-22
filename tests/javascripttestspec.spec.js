const {test, expect} =require('@playwright/test')




test('Basic Test -login to a website',async({ page }) => {
    
await page.goto("https://demoqa.com/automation-practice-form");



const firstname="vasista";
const mobile=8892932010;

await page.locator('input#firstName').fill(firstname);
await page.locator('input#userNumber').fill(mobile);


})