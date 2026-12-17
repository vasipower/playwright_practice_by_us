class CheckoutPage{

constructor(page){

this.page=page;


this.cartPagePrice=page.locator('.inventory_item_price');
this.checkoutBtn=page.locator('#checkout');
this.firstname=page.locator('#first-name');
this.lastname=page.locator('#last-name');
this.zipcode=page.locator('#postal-code');
this.continueBtn=page.locator('#continue');
this.finishBtn=page.locator('#finish');
this.completeHeader=page.locator('.complete-header');




}

async fillInfo(firstname,lastname,Zipcode){

    await this.firstname.fill(firstname);
  await this.lastname.fill(lastname);
  await this.zipcode.fill(String(Zipcode));
    await this.continueBtn.click();

}


async getPriceInCartPage(){


    await this.cartPagePrice.innerText();
}


async clickOnCheckoutBtn(){

    await this.checkoutBtn.click();

}

async clickOfinishBtn(){

    await this.finishBtn.click();

}

async clickOnfinishBtn(){

    await this.finishBtn.click();

}

async getcompleteHeaderTxt(){


    await this.completeHeader.innerText();
}
}
module.exports = {  CheckoutPage};