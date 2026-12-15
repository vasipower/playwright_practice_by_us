const {test, expect} =require('@playwright/test')




test('Handle Simple Alert-On button click,On button click, prompt box will appear',async({ page }) => {
    
await page.goto("https://demoqa.com/alerts");

let alerttxt='';
page.once('dialog',async (dialog) => {
console.log(dialog.message());
alerttxt=dialog.message();
await page.waitForTimeout(5000);
await dialog.accept('vasista');
await page.waitForTimeout(5000);
//await dialog.dismiss('vasista');

})

await page.locator('#promtButton').click();
await page.waitForTimeout(5000);

expect(alerttxt).toBe('Please enter your name');

const txtValidation=await page.locator('#promptResult').textContent();

expect(txtValidation).toBe('You entered vasista')


});



