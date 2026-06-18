const { test, expect } = require('@playwright/test')

test('job apply', async ({ page }) => {

    await page.goto("https://www.naukri.com/");

    await page.keyboard.press("Escape");
    await page.locator("#login_Layer").click();
    await page.getByPlaceholder("Enter your active Email ID / Username").fill("rohitpatil10080@gmail.com");
    await page.getByPlaceholder("Enter your password").fill("Rohit3680#");
    await page.locator(".loginButton").click();
    await page.locator("#ni-gnb-searchbar").click();
    await page.getByPlaceholder("Enter keyword / designation / companies")
        .fill("Software Testing");
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("Tab");
    const value = await page.getByPlaceholder("Enter keyword / designation / companies").inputValue();
    console.log(value);
    await page.getByText("4 years", { exact: true }).click();
    await page.keyboard.press("Tab");
    const counrtry = await page.locator(" //input[@placeholder='Enter location']");
    await counrtry.pressSequentially("pune");
    const options = await page.locator(".layer-wrap");
    const count = await options.count();

    for (let i = 0; i < count; i++) {


        //for (let i = 0; i < options.count(); i++) {

        const list = await options.nth(i).textContent();

        if (list === "Pune") {

            await options.nth(i).click();

            break;

        }
    }

    await page.locator('.nI-gNb-sb__icon-wrapper').click();
    await page.locator("[title='Work from office']").click();

    // await page.waitForLoadState('networkidle');
    // await page.locator("[title='Hybrid']").click();

    // await page.waitForLoadState('networkidle');
    // await page.locator("label:has-text('Remote')").click();

    const jobs = await page.locator(".styles_job-listing-container__OCfZC");
    const jobcount = await jobs.count();
    for (let i = 0; i < jobcount; i++) {

        await jobs.nth(i).click();
        //await page.locator(".company-site-button").first().click();




    }



})


