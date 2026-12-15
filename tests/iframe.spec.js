const {test, expect} =require('@playwright/test')




test('Handle checkbox',async({ page }) => {
    
await page.goto("https://practice.expandtesting.com/iframe");


const ifremaemain=page.frameLocator('#mce_0_ifr');
const innertextfromFrame1=await ifremaemain.locator('#tinymce').innerText();
console.log('text present in firt frame--> ',+innertextfromFrame1)

const ifremaemain2=page.frameLocator('#email-subscribe');

await ifremaemain2.locator('#email').fill('vasista@gmail.com')
await ifremaemain2.locator('#btn-subscribe').click();

await page.waitForTimeout(5000);

await page.locator('a:has-text("Home")').click();

});



