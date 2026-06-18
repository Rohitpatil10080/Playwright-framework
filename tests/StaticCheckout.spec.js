const { test, expect } = require("@playwright/test");
const { LoginPage } = require("../PageObject/LoginPage");
const { CheckoutPage } = require("../PageObject/CheckoutPage");

test("Checkout static data", async ({ page }) => {
  const login = new LoginPage(page);
  const checkout = new CheckoutPage(page);

  await login.goto();
  await login.login("standard_user", "secret_sauce");

  await page.click("#add-to-cart-sauce-labs-backpack");
  await page.click(".shopping_cart_link");
  await page.click("#checkout");

  await checkout.fillDetails("John", "Doe", "12345");
  await checkout.finish();

  await expect(checkout.successMsg).toHaveText("Thank you for your order!");
});