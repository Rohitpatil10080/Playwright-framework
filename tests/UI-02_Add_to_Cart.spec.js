const { test, expect } = require("@playwright/test");

const { InventoryPage } = require('./PageObject/InventoryPage');

test("Add product to cart", async ({ page }) => {
  const inventory = new InventoryPage(page);

  await page.goto("https://www.saucedemo.com/");
  await page.fill("#user-name", "standard_user");
  await page.fill("#password", "secret_sauce");
  await page.click("#login-button");

  await inventory.addProduct("Sauce Labs Backpack");

  await expect(inventory.cartBadge).toHaveText("1");
});