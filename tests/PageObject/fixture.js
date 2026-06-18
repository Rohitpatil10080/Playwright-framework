const base = require('@playwright/test');
const { PoManager1 } = require('./PoManager1');

exports.test = base.test.extend({

    poManager: async ({ page }, use) => {

        const poManager = new PoManager1(page);

        await use(poManager);
    }

});

exports.expect = base.expect;