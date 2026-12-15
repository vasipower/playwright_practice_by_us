const {test, expect} =require('@playwright/test')




test('learning assertions ',async({ page }) => {
    
await page.goto("https://demoqa.com/automation-practice-form");


const actual_title=await page.title();
console.log('page title->>> '+actual_title);

await expect(page).toHaveTitle('demosite');


await expect(page).toHaveURL(/.*automation-practice-form/); // /.*string/

const firstname=page.locator('#firstName');

await expect(firstname).toBeVisible();


const lastname=page.locator('#lastName');

await expect(lastname).toHaveAttribute('placeholder','Last Name');
await expect(firstname).toHaveAttribute('placeholder','First Name');

await  firstname.fill('vasista');
await expect(firstname).toHaveValue('vasista')


await page.waitForTimeout(5000);
const maleradioBtn=await page.locator('[value="Male"]');
maleradioBtn.click();
await expect(maleradioBtn).toBeChecked();


const gendarCount=await page.locator('input[name="gender"]');
await expect(gendarCount).toHaveCount(3);


const submitBtn=await page.locator('#submit');
await expect(submitBtn).toBeEnabled();


//await expect(firstname).toBeEmpty();

await page.waitForTimeout(5000);

await expect(page.locator('.practice-form-wrapper h5')).toHaveText('Student Registration Form');
//await expect(page.locator('.practice-form-wrapper h5')).toHaveText('vasista Registration Form');


await expect(submitBtn).toHaveCSS('display','inline-block');
await expect(submitBtn).toHaveCSS('text-align','center');

});



