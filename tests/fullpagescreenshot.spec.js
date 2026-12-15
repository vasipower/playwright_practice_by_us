const {test, expect} =require('@playwright/test')




test.only('full page screenshot',async({ page }) => {
    
await page.goto("https://demoqa.com/automation-practice-form");

const timestamp=new Date().toISOString().replace(/[:.]/g,'-');

await page.screenshot({
path:  `screenshot/fullpage-${timestamp}.png`,
fullPage:true

});
console.log('tested the screenshot feature')

});


//2026-12-1922:12