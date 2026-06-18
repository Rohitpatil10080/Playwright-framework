const { Sauce } = require("./Sauce");
const { SauceCartpage } = require("./SauceCartPage");
const { SauceCheckOutPage } = require("./SauceCheckOutPage");
const { SauceProductPage } = require("./SauceProductPage");


class PoManager1 {

    constructor(page) {
        this.page = page;
        this.sauce = new Sauce(page);
        this.cartpage = new SauceCartpage(page);
        this.checkoutpage = new SauceCheckOutPage(page);
        this.productname = new SauceProductPage(page);
    }

    getSaucePage() {
        return this.sauce;
    }

    getsaucecartpage() {
        return this.cartpage;
    }

    getcheckoutpage() {
        return this.checkoutpage;
    }
    getproductpage() {
        return this.productname;
    }
}

module.exports = { PoManager1 };