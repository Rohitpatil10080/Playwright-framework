class Sauce {
    constructor(page) {
        this.page = page;

        // Login
        this.us = page.locator("#user-name");
        this.pass = page.locator("#password");
        this.btn = page.locator("#login-button");


    }

    async goto() {
        await this.page.goto("https://www.saucedemo.com/");
    }

    async login(us, pass) {
        await this.us.fill(us);
        await this.pass.fill(pass);
        await this.btn.click();
    }


}


module.exports = { Sauce };