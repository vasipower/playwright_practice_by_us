const {test, expect} =require('@playwright/test')




test.only('full page screenshot',async({ page }) => {
    
await page.goto("https://demoqa.com/automation-practice-form");
const timestamp=new Date().toISOString().replace(/[:.]/g,'-');

const exactbtn= page.locator('#submit');
await exactbtn.isEnabled();


await exactbtn.screenshot({path: `screenshot/exactscreenshot-${timestamp}.png`})



console.log('tested the exact element screenshot feature')

});


