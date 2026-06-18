const { Dashboard } = require('./Dashboard');
const { LoginPage } = require('./LoginPage');
//const { Checkout } = require('./Checkout');

class PoManager {
    constructor(page) {
        this.page = page;
        this.login = new LoginPage(page);
        this.dashboard = new Dashboard(page);
        //this.checkout = new Checkout(page);
    }

    getLoginPage() {
        return this.login;
    }

    getDashboard() {
        return this.dashboard;
    }

    getCheckout() {
        return this.checkout;
    }
}

module.exports = { PoManager };