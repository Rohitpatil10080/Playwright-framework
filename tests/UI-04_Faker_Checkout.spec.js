const { test, expect } = require("@playwright/test");
const { LoginPage } = require("../PageObject/LoginPage");
const { CheckoutPage } = require("../PageObject/CheckoutPage");
const { generateUser } = require("../utils/fakerData");

test("Checkout with Faker", async ({ page }) => {
  const login = new LoginPage(page);
  const checkout = new CheckoutPage(page);
  const data = generateUser();

  await login.goto();
  await login.login("standard_user", "secret_sauce");

  await page.click("#add-to-cart-sauce-labs-backpack");
  await page.click(".shopping_cart_link");
  await page.click("#checkout");

  await checkout.fillDetails(data.firstName, data.lastName, data.zip);
  await checkout.finish();

  await expect(checkout.successMsg).toBeVisible();
});