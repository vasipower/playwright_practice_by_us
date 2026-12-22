import { test, expect } from '@playwright/test';

test('basic test', async ({ page }) => {
await page.goto("https://demoqa.com/automation-practice-form");

const firstname: string="vasista";
const mobile: string="9999887654";

await page.locator('input#firstName').fill(firstname);
await page.locator('input#userNumber').fill(mobile);
await page.waitForTimeout(5000);
}); 


// variable declaration                 const name="vasista"         const name: string="vasista" 
//error timing                          runt time                          compile time 
//refectaring                         risky/ not much                  safe 



