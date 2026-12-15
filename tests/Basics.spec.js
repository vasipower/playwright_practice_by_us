const {test, expect} =require('@playwright/test')




test('Basic Test -login to a website',async({ page }) => {
    
await page.goto("https://demoqa.com/automation-practice-form");

await page.locator('input#firstName').fill('Pawan');
//await page.locator('input#firstName').type('Pawan');

await page.locator('[placeholder="Last Name"]').fill(' Kumar');

await page.locator('[placeholder="name@example.com"]').fill('1pawan.Kumar@gmail.com');

await page.waitForTimeout(5000);
await page.locator('[value="Male"]').click();

await page.locator('input#userNumber').fill('8899776655');
await page.locator('textarea#currentAddress').fill('welcome to playWright');


await page.waitForTimeout(5000);
await page.locator('input#uploadPicture').setInputFiles('/Users/user/Desktop/upload1.png');

await page.locator('#dateOfBirthInput').click();
await page.locator('.react-datepicker__month-select').selectOption({ label: 'September' });
await page.locator('.react-datepicker__year-select').selectOption({ label: '1999' });
await page.locator('div[aria-label*="September 7th, 1999"]').click();
await page.waitForTimeout(5000);
//slecting subject from dropdown
 await page.locator('#subjectsInput').fill("Maths")
await page.locator('.subjects-auto-complete__menu').first().click();

    await page.waitForTimeout(5000);


     await page.locator('#hobbies-checkbox-3').click();


     await page.locator('#state input').fill('Haryana');
     await page.keyboard.press('Enter');
   
     //await page.locator('#react-select-3-input-option-2').click();//Haryana

await page.locator('#city input').fill('Panipat');
 await page.keyboard.press('Enter');
  await page.locator('#submit').click();


await expect(page.locator('#example-modal-sizes-title-lg')).toHaveText('Thanks for submitting the form');
});



