// const { test, expect } = require('@playwright/test');

// ('Fill DemoQA Practice Form', async ({ page }) => {

//   await page.goto('https://demoqa.com/automation-practice-form');

//   // Remove ads/footer that can block clicks
//   await page.evaluate(() => {
//     document.querySelector('#fixedban')?.remove();
//     document.querySelector('footer')?.remove();
//   });

//   // First name, Last name, Email
//   await page.locator('#firstName').type('Rahul');
//   await page.locator('#lastName').type('Shetty');
//   await page.locator('#userEmail').type('rahulshetty@example.com');
//  await page.waitForTimeout(5000);
//   // Gender (Male) - the radio input is hidden, so click its label
//   await page.locator('label[for="gender-radio-1"]').click();

//   // Mobile number (10 digits)
//   await page.locator('#userNumber').type('9876543210');

//   // Date of Birth - select today's date
//   await page.locator('#dateOfBirthInput').click();
//   await page.locator('.react-datepicker__day--today').click();
//  await page.waitForTimeout(5000);
//   // Subjects (optional)
//   await page.locator('#subjectsInput').type('Maths');
//   await page.keyboard.press('Enter');
//  await page.waitForTimeout(5000);
//   // Hobbies (Sports)
//   //await page.locator('label[for="hobbies-checkbox-1"]').click();

//   // Picture - click on Choose File button and select a local file from Mac
//   const [fileChooser] = await Promise.all([
//     //page.waitForEvent('filechooser'),
//     page.locator('#uploadPicture').click()
//   ]);

//    await page.waitForTimeout(5000);
//   await fileChooser.setFiles('/Users/yourname/Desktop/sample.png'); // change to your real file path


//    await page.waitForTimeout(5000);
//   // Current Address
//   await page.locator('#currentAddress').type('Delhi, India');

//    await page.waitForTimeout(5000);
  
//  await page.locator('#state').click();
// await page.locator('#state input').type('Uttar Pradesh');
// await page.keyboard.press('Enter');

// await page.locator('#city').click();
// await page.locator('#city input').type('Agra');
// await page.keyboard.press('Enter');




//   // Submit
//   await page.locator('#submit').scrollIntoViewIfNeeded();
//   await page.locator('#submit').click();

//   // Verify the confirmation popup
//   await expect(page.locator('.modal-content')).toBeVisible();
//   await expect(page.locator('#example-modal-sizes-title-lg')).toHaveText('Thanks for submitting the form');

//   // Close popup
//   await page.locator('#closeLargeModal').click();
// });