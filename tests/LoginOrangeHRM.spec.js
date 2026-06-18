const { test, expect } = require('@playwright/test');
const { LoginOrangeHRM } = require("./PageObject/LoginOrangeHRM");

test("Login", async ({ page }) => {

  const loginOrangeHRM = new LoginOrangeHRM(page)
  await loginOrangeHRM.goto();
  await loginOrangeHRM.getlogindetails("Admin", "admin123");

  await expect(page).toHaveURL(/dashboard/);


})

test.only("AdminRole", async ({ page }) => {

  const loginOrangeHRM = new LoginOrangeHRM(page);
  await loginOrangeHRM.goto();
  await loginOrangeHRM.getlogindetails("Admin", "admin123");
  await loginOrangeHRM.getRole("Rohit");
  await loginOrangeHRM.selectdropdown("Admin","RohitP");
  
  await page.pause();
  
});

