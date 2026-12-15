const {test, expect} =require('@playwright/test');
const { escape } = require('node:querystring');


test('Handle checkbox',async({ page }) => {
    
await page.goto("https://www.globalsqa.com/demo-site/datepicker/");

const ifremaemain=page.frameLocator('.demo-frame').first();
//await ifremaemain.locator('#datepicker').click();
const dateField= ifremaemain.locator('#datepicker');
dateField.click();
await page.waitForTimeout(5000);

//sep 7 1999

while(true){
const yearAndMonth=await ifremaemain.locator('.ui-datepicker-title').textContent();

if(yearAndMonth.includes('September')&& yearAndMonth.includes('1999')){
break;
}
await ifremaemain.locator('.ui-datepicker-prev').click();

}
await ifremaemain.locator('a.ui-state-default').getByText('7',{exact:true}).click();

await page.waitForTimeout(5000);

await expect(dateField).toHaveValue('09/07/1999');
console.log(' Data is correctly selected ')



});
