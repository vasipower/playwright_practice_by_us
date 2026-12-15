const {test, expect} =require('@playwright/test')




test.only('Handle checkbox',async({ page }) => {
    
await page.goto("https://practice.expandtesting.com/checkboxes");
    
//await page.goto("/checkboxes");

await page.locator('#checkbox1').click();
await page.waitForTimeout(5000);

if(!(await page.locator('#checkbox2').isChecked())){

    await page.locator('#checkbox2').click();
    console.log('inside if condition');
}
// await page.locator('#checkbox1').click();
// await page.waitForTimeout(5000);
expect(await page.locator('#checkbox1').isChecked()).toBeTruthy();
expect(await page.locator('#checkbox2').isChecked()).toBeTruthy();
});



// test('Understaning of playwright config file ',async({ page }) => {
    
// await page.goto("https://www.google.com/");

// await page.waitForTimeout(5000);
// console.log('Both test cases');
// await page.locator('#checkbox1').click();
// });



