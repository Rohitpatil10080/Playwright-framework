const { test, expect } = require('@playwright/test');
const { text, json } = require('node:stream/consumers');
const { PoManager } = require('./PageObject/PoManager');
//const dataset =JSON.parse(JSON.stringify(require("../APIUtils"/Placeholder)))


test('Register', async ({ page }) => {

    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    const reg = page.locator('.btn1');
    const firstname = page.locator('#firstName');
    const lastname = page.locator('#lastName');
    const mail = page.locator('#userEmail');
    const phoneno = page.locator('#userMobile');
    const dropdowns = page.locator('.custom-select');
    const userpassword = page.locator('#userPassword');
    const confrimpasword = page.locator('#confirmPassword');
    const register1 = page.locator("[type='submit']");
    await reg.click();
    await firstname.fill("Rohit");
    await lastname.fill("Patil");
    await mail.fill("rohitpatil12@gmail.com");
    await phoneno.fill("9545322345");
    await dropdowns.selectOption('Engineer');
    await page.locator("[value='Male']").check();
    await expect(page.locator("[value='Male']")).toBeChecked();
    await userpassword.fill("Test@1234");
    await confrimpasword.fill("Test@1234");
    await page.locator("[type='checkbox']").click();
    await register1.click();
    const error = await page.locator('#toast-container').textContent();
    console.log(error);
    await page.pause();

})

test.only('login', async ({ page }) => {

    const poManager= new PoManager(page)

    const productName = "ZARA COAT 3";
    const username = "rohitpatil12@gmail.com";
    const pass = "Test@1234";
    // const id="6a2870a417ee3e78bacbf8a4";
    const products = page.locator('.card-body');
    // const login = PoManager.getLoginPage();
    // const checkout=PoManager.getcheckout();

    await login.goTo();
    await login.Validlogin(username, pass);
    const dashboard = poManager.getDashboard();
    await dashboard.searchproducts(dataset.productName);
    await dashboard.NavigatetoCart();

    const checkout=poManager.checkouverify();
    //await checkout.checkouverify();
    await checkout.carddetails("4542 9931 9292 3216","123","Rohit","Coupon123");
    await checkout.selectcountry("ind", "India ");

    await expect(page).toHaveURL(/dashboard/);
   // await page.waitForLoadState('networkidle');
   // await page.locator(".card-body b").first().waitFor();


    //await page.locator("[routerlink*='cart']").click();
    const boolean = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
    // const cardnumber = page.locator("//div[contains(text(),'Credit Card Number ')]/following-sibling::input");
    // const cvv = page.locator("//div[contains(text(),'CVV Code ')]/following-sibling::input");
    // expect(boolean).toBeTruthy();
    // await page.locator("//button[contains(text(),'Checkout')]").click();
    // await cardnumber.fill("4542 9931 9292 3216");
    // //const expiray = await page.locator('div select').nth(0).click();
    // await cvv.fill("123");
    // await page.locator("//div[contains(text(),'Name on Card')]/following::input[1]").fill("ROhit");
    // await page.locator("[name='coupon']").fill("FirstOrder");
    // await page.locator("[type='submit']").click();
    const errormsg = await page.locator('p.mt-1').textContent();
    console.log(errormsg);
    // await page.locator("[placeholder='Select Country']").pressSequentially("ind", { delay: 150 });
    // await page.locator("[placeholder='Select Country']").waitFor();
    // //await page.locator("span.ng-star-inserted").nth(1).click();*/
    // const options = page.locator(".ta-results");
    // await options.waitFor()
    // const dropdown1 = await options.locator("button").count();

    // for (let i = 0; i < dropdown1; i++) {
    //     const text1 = await options.locator("button").nth(i).textContent()

    //     if (text1 === " India") {

    //         await options.locator("button").nth(i).click();
    //         break;
    //     }
    // }

    const label = await page.locator(".mt-5 label").first();
    await expect(label).toHaveText(username);
    await page.locator('.btnn').click();
    await expect(page.locator('.hero-primary')).toHaveText(" Thankyou for the order. ");
    const orderid = await page.locator('.em-spacer-1 .ng-star-inserted').textContent();
    console.log(orderid);
    await page.locator("label[routerlink='/dashboard/myorders']").click();
    const history = await page.locator('tbody tr');


    for (let i = 0; i < await history.count(); i++) {

        const text2 = await history.nth(i).locator("th").textContent();

        if (orderid.includes(text2)) {
            await history.nth(i).locator("button").first().click();
            break;
        }


    }

    const finalorder = await page.locator(".col-text").textContent();
    await expect(orderid.includes(finalorder)).toBeTruthy();

    //await page.pause();


})
