const { CheckoutPage } = require("./CheckoutPage");
const { PoManager } = require("./PoManager");

class Checkout {
    constructor(page) {
        this.page = page;
        this.check_button = page.locator("//button[contains(text(),'Checkout')]");
        this.cardnumber = page.locator("//div[contains(text(),'Credit Card Number ')]/following-sibling::input");
        this.cvv = page.locator("//div[contains(text(),'CVV Code ')]/following-sibling::input");
        this.namecard = page.locator("//div[contains(text(),'Name on Card')]/following::input[1]");
        this.fillcoupon = page.locator("[name='coupon']");
        this.btn = page.locator("[type='submit']");

        this.country = page.locator("[placeholder='Select Country']");
        
        this.options = page.locator(".ta-results");



    }
    async checkouverify() {
        await this.check_button.click();
    }
    async carddetails(cardnumber, cvv, namecard, fillcoupon) {
        await this.cardnumber.fill(cardnumber);
        await this.cvv.fill(cvv);
        await this.namecard.fill(namecard);
        await this.fillcoupon.fill(fillcoupon);
        await this.btn.click();


    }
    async selectcountry(countryName, countrytoselect) {
       

        await this.country.type(countryName, { delay: 150 });
         await this.country.waitFor();
           const dropdown1 = await this.options.locator("button").count();
        await this.country.click();

      

        for (let i = 0; i < dropdown1; i++) {
            const text1 = await this.options.locator("button").nth(i).textContent()

            if (text1 === countryName) {

                await this.options.locator("button").nth(i).click();
                break;
            }
        }

    }
}
module.exports = { CheckoutPage };