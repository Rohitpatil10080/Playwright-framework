
const { test, expect } = require('@playwright/test');
let webcontext;

test.beforeAll(async({browser}) => {
    const context=await browser.newContext()
   const page =await context.newPage();
   await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    await page.locator('#userEmail').fill("rohitpatil12@gmail.com");
    await page.locator('#userPassword').fill("Test@1234");
    await page.locator('#login').click();

    await expect(page).toHaveURL(/dashboard/);
    await page.waitForLoadState('networkidle');
    await context.storageState({path: 'state.json'})
    const webcontext=await browser.newContext({storageState:'state.json'})

})
test('login', async ({ page }) => {

    const productName = "ZARA COAT 3";
    const newpage=await webcontext.newPage()
    //const emailid = "rohitpatil12@gmail.com";
    // const id="6a2870a417ee3e78bacbf8a4";
    const products = page.locator('.card-body');
    

    /*await page.goto('https://rahulshettyacademy.com/client/#/auth/login');

    await page.locator('#userEmail').fill(emailid);
    await page.locator('#userPassword').fill("Test@1234");
    await page.locator('#login').click();

    await expect(page).toHaveURL(/dashboard/);
    await page.waitForLoadState('networkidle');*/
    await page.locator(".card-body b").first().waitFor();
    const titles = await page.locator(".card-body b").allTextContents();
    console.log(titles);
    const count = await products.count();
    for (let i = 0; i < count; ++i) {
        if (await products.nth(i).locator("b").textContent() === productName) {
            //add to cart
            //await products.nth(i).locator("text= Add To Cart").click();
            await products.nth(i).locator("//button[contains(text(),' Add To Cart')]").click();
            break;
        }



    }

    await page.locator("[routerlink*='cart']").click();
    const boolean = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
    const cardnumber = page.locator("//div[contains(text(),'Credit Card Number ')]/following-sibling::input");
    const cvv = page.locator("//div[contains(text(),'CVV Code ')]/following-sibling::input");
    expect(boolean).toBeTruthy();
    await page.locator("//button[contains(text(),'Checkout')]").click();
    await cardnumber.fill("4542 9931 9292 3216");
    //const expiray = await page.locator('div select').nth(0).click();
    await cvv.fill("123");
    await page.locator("//div[contains(text(),'Name on Card')]/following::input[1]").fill("ROhit");
    await page.locator("[name='coupon']").fill("FirstOrder");
    await page.locator("[type='submit']").click();
    const errormsg = await page.locator('p.mt-1').textContent();
    console.log(errormsg);
    await page.locator("[placeholder='Select Country']").pressSequentially("ind", { delay: 150 });
    await page.locator("[placeholder='Select Country']").waitFor();
    //await page.locator("span.ng-star-inserted").nth(1).click();*/
    const options = page.locator(".ta-results");
    await options.waitFor()
    const dropdown1 = await options.locator("button").count();

    for (let i = 0; i < dropdown1; i++) {
        const text1 = await options.locator("button").nth(i).textContent()

        if (text1 === " India") {

            await options.locator("button").nth(i).click();
            break;
        }
    }

    const label = await page.locator(".mt-5 label").first();
    await expect(label).toHaveText(emailid);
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
