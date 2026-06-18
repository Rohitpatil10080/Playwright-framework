const { test, expect } = require('@playwright/test');
const { execPath } = require('node:process');

//new context open new page using context

test('new page', async ({ browser }) => {

    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/")
    console.log(await page.title());
    const username = page.locator('#username');
    const password = page.locator('#password');
    const signIn = page.locator('#signInBtn');

    await username.fill("rahulshettyacadem");
    await password.fill("Learning@830$3mK2");
    await signIn.click();
    console.log(await page.locator("[style*='block']").textContent());
    const errormsg = await page.locator("[style*='block']");
    await expect(errormsg).toBeVisible();
    await expect(errormsg).toContainText("Incorrect")
    await expect(page.locator("[style*='block']")).toContainText("Incorrect");
    await username.fill("");
    await username.fill("rahulshettyacademy")
    await signIn.click();
    const products = page.locator(".card-body b");

    await products.first().waitFor();

    console.log(await products.allTextContents());
    //const product = await page.locator('.card-body a').allTextContents();
    // console.log(product)
    await page.pause();


})




test('new page2 using page fixture', async ({ page }) => {

    page.goto("https://rahulshettyacademy.com/loginpagePractise/");

    const username = page.locator('#username');
    const password = page.locator('#password');
    await username.fill("rahulshettyacadem");
    await password.fill("Learning@830$3mK2");
    const documentlink = page.locator("[href*='documents-request']");
    const dropdown = page.locator('select.form-control');
    await dropdown.selectOption('Consultant');
    await page.getByRole('radio', { name: 'User' }).click();
    await page.locator('#okayBtn').click();
    await expect(page.getByRole('radio', { name: 'User' })).toBeChecked();
    await page.locator('#terms').click();
    await expect(page.locator('#terms')).toBeChecked();
    await page.locator('#terms').uncheck();
    expect(await page.locator('#terms').isChecked()).toBeFalsy();
    await expect(documentlink).toHaveAttribute('class', 'blinkingText');
    //await page.pause();
})

test('child window handle', async ({ browser }) => {

    const context = await browser.newContext();
    const page = await context.newPage();
    const username = page.locator('#username');
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");

    const downloadlink = page.locator("[href*='documents-request']");

    const [newPage] = await Promise.all([
        context.waitForEvent('page'),
        downloadlink.click(),
    ])

    const text = await newPage.locator('.red').textContent();
    const array = text.split("@");
    const email = array[1].split(" ")[0]
    console.log(email);

    const username1 = await username.fill(email);
    console.log(username1);
    await page.pause();

})
