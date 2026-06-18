const { test, expect } = require("@playwright/test");

test("Add multiple products to cart", async ({ page }) => {
  await page.goto("https://www.saucedemo.com/");

  // Login
  await page.fill("#user-name", "standard_user");
  await page.fill("#password", "secret_sauce");
  await page.click("#login-button");

  // Add multiple products
  await page.click("#add-to-cart-sauce-labs-backpack");
  await page.click("#add-to-cart-sauce-labs-bike-light");
  await page.click("#add-to-cart-sauce-labs-fleece-jacket");

  // Verify cart badge = 3
  const cartBadge = page.locator(".shopping_cart_badge");
  await expect(cartBadge).toHaveText("3");

  // Open cart
  await page.click(".shopping_cart_link");

  // Verify products are visible in cart
  await expect(page.locator("text=Sauce Labs Backpack")).toBeVisible();
  await expect(page.locator("text=Sauce Labs Bike Light")).toBeVisible();
  await expect(page.locator("text=Sauce Labs Fleece Jacket")).toBeVisible();
});