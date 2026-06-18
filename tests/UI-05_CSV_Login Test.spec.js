const { test, expect } = require("@playwright/test");
const { LoginPage } = require("../PageObject/LoginPage");
const { readCSV } = require("../utils/csvReader");
const path = require("path");

const users = readCSV(path.join(__dirname, "../test-data/logins.csv"));

for (const user of users) {
  test(`CSV login - ${user.username}`, async ({ page }) => {
    const login = new LoginPage(page);

    await login.goto();
    await login.login(user.username, user.password);

    if (user.expected === "success") {
      await expect(page).toHaveURL(/inventory/);
    } else {
      await expect(login.errorMsg).toBeVisible();
    }
  });
}