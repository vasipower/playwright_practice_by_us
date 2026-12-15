const {test, expect} =require('@playwright/test')




test('Handle hover ',async({ page }) => {
    
await page.goto("https://practice.expandtesting.com/hovers");



await page.waitForTimeout(5000);
const  elemnet_candi = await page.locator('.figure').first(); //nth(0) nth(1)   nth(2)

// const firstSTU=await page.locator('.figure').first();
// await firstSTU.hover()

await elemnet_candi.hover();
await page.waitForTimeout(5000);
//const canditXT=await page.locator('.figure').first().hover().locator('h5');

const caption= elemnet_candi.locator('h5');

const canditXT=await caption.textContent();


console.log('canidate name->> '+canditXT);


await expect(caption).toHaveText('name: user1')
});



