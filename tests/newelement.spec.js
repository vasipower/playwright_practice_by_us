const {test, expect} =require('@playwright/test')




test('Handle hover ',async({ page }) => {
    
await page.goto("https://demoqa.com/automation-practice-form");

await page.getByPlaceholder('First Name').fill('Vasista');
await page.getByPlaceholder('Last Name').fill('TVN');
await page.getByPlaceholder('name@example.com').fill('TVN@gmail.com');
await page.getByPlaceholder('Mobile Number').fill('8892932010');
await page.getByPlaceholder('Current Address').fill('Bangalore');
await page.waitForTimeout(5000);
await page.waitForTimeout(5000);


await page.getByLabel('Male',{exact:true}).click({force:true});
await page.getByLabel('Sports',{exact:true}).click({force:true});

await page.waitForTimeout(5000);


await page.getByRole('checkbox',{name:'Reading'}).check({force:true})
await page.getByRole('checkbox',{name:'Music'}).check({force:true})




await page.getByRole('button', {name:'Submit'}).click({force:true});


const headingtxt= page.getByRole('heading', {name:'Thanks for submitting the form'});
//await expect(headingtxt).toBeVisible();

//await page.getByRole('button', {name:'Close'}).click({force:true});




});



