class ProductPage{

constructor(page){

this.page=page;
this.backpackName=page.locator('text=Sauce Labs Backpack');
this.backpackPriceiInPDetailapage=page.locator('.inventory_details_price');
this.addToCartBtn=page.locator('#add-to-cart');
this.cartIcon=page.locator('.shopping_cart_link');
}


async selectBackpack(){

    await this.backpackName.click();

}


async getPrice(){

    await this.backpackPriceiInPDetailapage.innerText();
}

async addToCart(){

    await this.addToCartBtn.click();

}

async goToCart(){

   
 await this.cartIcon.click();
   // const {page}=this;

// await Promise.all([

//      page.waitForResponse(res=>res.url().includes('cart')&& res.status()===200), await this.cartIcon.click()


// ]);


}

}

module.exports={ProductPage};