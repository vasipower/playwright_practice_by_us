const {test, expect} =require('@playwright/test')
const { LoginPage } = require('../pages/loginpage');
const {ProductPage}=require('../pages/productpage');
const {CheckoutPage}=require('../pages/checkoutpage');
const fs=require('fs');
const path = require('path');
const{ propertiesReader}= require('properties-reader');
const properties= propertiesReader({sourceFile:path.join(__dirname,'../config.properties')});


test('E2E flow test',async({ page }) => {
    

console.log('Able to login ')
const LP =new LoginPage(page);
const PP=new ProductPage(page);
const CP=new CheckoutPage(page); 

await page.goto(properties.get('url'));


//await loginPage.login(properties.get('username'),properties.get('password'));
await LP.loginMethod(properties.get('username'),properties.get('password'));
//await page.waitForTimeout(5000);
console.log('Able to login ')

await PP.selectBackpack();
console.log('Able to Navigate to Product Details Page ')

const originalPrice=await PP.getPrice();
await PP.addToCart();
await PP.goToCart();

//await page.waitForTimeout(5000);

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
await expect(headerTxt).toHaveText('Thank you for your order!')
console.log('Able to complete the flow  ')
});



