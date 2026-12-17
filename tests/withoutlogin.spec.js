const {test, expect} =require('@playwright/test')




test('login flow',async({ page }) => {
    

  await page.waitForTimeout(5000);
  await page.goto('https://www.saucedemo.com/inventory-item.html?id=4');

  await page.waitForTimeout(5000);

  await expect(page.locator('.add-to-cart')).toBeVisible();

});


//cookies



//session id
