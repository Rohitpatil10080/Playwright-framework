const { test,expect } = require("@playwright/test")

test('Alerts',async({page})=>{

await page.goto("https://rahulshettyacademy.com/AutomationPractice/")

page.on('dialog',dialog=>dialog.accept());
//page.on('dialog',dialog=>dialog.dismiss());
await page.locator("#confirmbtn").click();

const framepage=page.frameLocator('courses-iframe');
await framepage.locator("li a[href*='lifetime-access']").click()
;




})


