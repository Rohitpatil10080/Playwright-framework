const { test, request, expect } = require("@playwright/test");

test("Login API test", async () => {
  const apiContext = await request.newContext();

  const response = await apiContext.post("https://www.saucedemo.com/login", {
    data: {
      username: "standard_user",
      password: "secret_sauce"
    }
  });

  expect(response.status()).toBe(200);
});


