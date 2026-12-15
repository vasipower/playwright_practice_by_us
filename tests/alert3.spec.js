const {test, expect} =require('@playwright/test')




test('Handle Simple Alert-On button click, confirm box will appear',async({ page }) => {
    
await page.goto("https://demoqa.com/alerts");

let alerttxt='';
page.once('dialog',async (dialog) => {
console.log(dialog.message());
alerttxt=dialog.message();
await page.waitForTimeout(5000);
await dialog.accept();
//await dialog.dismiss();

})

await page.locator('#confirmButton').click();
await page.waitForTimeout(5000);

expect(alerttxt).toBe('Do you confirm action?');

const txtValidation=await page.locator('#confirmResult').textContent();

expect(txtValidation).toBe('You selected Ok')

//expect(txtValidation).toBe('You selected Cancel')


});



