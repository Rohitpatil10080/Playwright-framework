const {test,expect} = require('@playwright/test');
const path = require('node:path');


test("more validation",async({ page })=>{


await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
await expect(page.locator("#displayed-text")).toBeVisible();
await page.locator("#displayed-text").screenshot({path: 'partialscreenshot.png'});
await page.screenshot({path:'screenhot.png'})
await page.locator("#hide-textbox").click();

})


test.only("more validation1",async({ page })=>{

    await page.goto("https://www.google.com/");
    expect(await page.screenshot()).toMatchSnapshot('google.png');

})