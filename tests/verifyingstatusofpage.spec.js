const {test, expect} =require('@playwright/test')
const { LoginPage } = require('../pages/loginpage');
const {ProductPage}=require('../pages/productpage');
const {CheckoutPage}=require('../pages/checkoutpage');
const fs=require('fs');
const path = require('path');
const{ propertiesReader}= require('properties-reader');
const properties= propertiesReader({sourceFile:path.join(__dirname,'../config.properties')});





test.afterAll(async()=>{

console.log('execution is completed')
});

test('E2E flow test',async({ page }) => {


    const  LP =new LoginPage(page); 
    const  PP=new ProductPage(page);
   const  CP=new CheckoutPage(page); 

await page.goto(properties.get('url'));
await LP.loginMethod(properties.get('username'),properties.get('password'));
   console.log('execution is started before each--->>>>>')

await PP.selectBackpack();
console.log('Able to Navigate to Product Details Page--->>>>>');

const originalPrice=await PP.getPrice();
await PP.addToCart();


//const responsePromise = page.waitForResponse(res => res.url().includes('cart') && res.status() === 200);
//await inventoryPage.cartIcon.click(); 
//await PP.goToCart();
//await responsePromise;



// await Promise.all([
//         page.waitForResponse(res => 
//             res.url().includes('/cart.html') && 
//             res.request().resourceType() === 'document' && 
//             res.status() === 200
//         ),
//        PP.goToCart()
//     ]);


 await Promise.all([
     page.waitForTimeout(5000),
page.waitForURL('**/cart.html'), PP.goToCart()
      ]);

const PriceInCheckoutPage=await CP.getPriceInCartPage();
await expect(PriceInCheckoutPage).toBe(originalPrice);
console.log('Able to verify tge price ')


await CP.clickOnCheckoutBtn();


await CP.fillInfo(properties.get('firstname'),properties.get('lastname'),properties.get('zipcode'))

console.log('Able to naviagte to cart completion screen ')

const overviewPagePrice=await CP.getPriceInCartPage();
await expect(overviewPagePrice).toBe(originalPrice);

await CP.clickOnfinishBtn();
const headerTxt= page.locator('.complete-header')
//await expect(headerTxt).toHaveText('Thank you for your order!')
await expect(headerTxt).toHaveText(properties.get('successmessage'))
console.log('Able to complete the flow  ')
});



// test('E2E flow test for 2nd test case',async({ page }) => {

//   //  await page.waitForTimeout(5000);

// console.log('execution is  for 2nd test case --->>>>>')

//     });