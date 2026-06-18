const { test, expect } = require('@playwright/test');

test('login', async ({ page }) => {


    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    await page.getByPlaceholder('Username').fill("Admin");
    await page.getByPlaceholder('Password').fill("admin123");
    await page.locator("//button[@type='submit']").click();
    await expect(page).toHaveURL(/dashboard/);
    await page.waitForTimeout(5000);
    const home = page.locator('.oxd-userdropdown-tab');

    if (await home.isVisible()) {
        await page.waitForTimeout(5000);
        await home.click();
    }
 })
    test('Forgot password', async ({ page }) => {

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    await page.pause();   
    const forgot = page.locator('.orangehrm-login-forgot-header');

    await forgot.click();
//await page.pause();  
});
 //await page.pause();

   




