class Dashboard {

    constructor(page) {
        this.products = page.locator('.card-body');
        this.prdoucttext = page.locator(".card-body b");
        this.cart = page.locator(".card-body b");
        this.clickcart = page.locator("[routerlink*='cart']");

    }
    async searchproducts(productName) {
        const titles = this.prdoucttext.allTextContents();
        console.log(titles);
        const count = await this.products.count();
        for (let i = 0; i < count; ++i) {
            if (await this.products.nth(i).locator("b").textContent() === productName) {
                //add to cart
                //await products.nth(i).locator("text= Add To Cart").click();
                await this.products.nth(i).locator("//button[contains(text(),' Add To Cart')]").click();
                break;
            }


        }



    }
    async NavigatetoCart() {
        await this.clickcart.click();
    }

}
module.exports = { Dashboard };
