const {test, expect} =require('@playwright/test')




test('login flow',async({ page }) => {
    

  await page.goto('https://www.saucedemo.com/');
await page.locator('[data-test="username"]').click();
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').click();
  await page.waitForTimeout(5000);
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await expect(page.locator('[data-test="login-button"]')).toBeVisible();
  await page.locator('[data-test="login-button"]').click();
  await page.waitForTimeout(5000);
  await expect(page.locator('[data-test="title"]')).toContainText('Products');

  await expect(page).toHaveURL(/.*inventory.html/)
  await page.waitForTimeout(5000);


  //await page.context().storageState({path:'playwright/.auth/user.json'})


});