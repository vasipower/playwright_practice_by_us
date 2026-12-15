const {test, expect} =require('@playwright/test')




test('Handle Simple Alert from test site',async({ page }) => {
    
await page.goto("https://demoqa.com/alerts");

let alerttxt='';
page.once('dialog',async (dialog) => {
console.log(dialog.message());
alerttxt=dialog.message();
await page.waitForTimeout(5000);
await dialog.accept();

})

await page.locator('#alertButton').click();
await page.waitForTimeout(5000);

expect(alerttxt).toBe('You clicked a button');
});



