class SauceCartpage
{
    constructor(page)
    {
        this.page=page;
        this.cartBtn = page.locator(".shopping_cart_link");
    }
      async Cart() {
        await this.cartBtn.click();
}
}
module.exports={SauceCartpage};