class SauceCheckOutPage {
    constructor(page) {
        this.firstname = page.getByPlaceholder("First Name");
        this.lastname = page.getByPlaceholder("Last Name");
        this.postal = page.getByPlaceholder("Zip/Postal Code");
        this.submitb = page.locator("[type='submit']");

        this.checkoutBtn = page.locator("#checkout");
        this.finishBtn = page.locator("#finish");
        this.backBtn = page.locator("#back-to-products");

    }

    async personalinfo(firstname, lastname, postal) {
        await this.firstname.fill(firstname);
        await this.lastname.fill(lastname);
        await this.postal.fill(postal);
        await this.submitb.click();
    }

    async checkout1() {
        await this.checkoutBtn.click();
    }
    async finishpage() {
        await this.finishBtn.click();
    }

    async backproduct() {
        await this.backBtn.click();
    }


}
module.exports = { SauceCheckOutPage };