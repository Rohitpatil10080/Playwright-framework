//const { test, expect } = require("@playwright/test");
const { PoManager1 } = require("./PageObject/PoManager1");
const users = require("./TestData/sauce.json");
const { test, expect } = require("./PageObject/fixture");

const products = [
    "Sauce Labs Backpack",
    "Sauce Labs Bike Light",
    "Sauce Labs Onesie"
];

// //datadriven testing using array we can do using json csv data as well
// const users = [
//     {
//         firstname: "Rohit",
//         lastname: "Patil",
//         postal: "416551"
//     },
//     {
//         firstname: "Amit",
//         lastname: "Sharma",
//         postal: "110001"
//     }
// ];


//test("login", async ({ page }) => {
// let sauce;
// let poductpage;
// let cartpage;
// let checkoutpage;

test.beforeEach(async ({ page,poManager }) => {
   


    //const poManager = new PoManager1(page);

    sauce = poManager.getSaucePage();
    poductpage = poManager.getproductpage();
    cartpage = poManager.getsaucecartpage();
    checkoutpage = poManager.getcheckoutpage();

    await sauce.goto();
    await sauce.login("standard_user", "secret_sauce");
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");

})

test("Add Product", async ({ page }) => {

    for(const product of products)
    {
           await poductpage.addproduct(product); 
    }

  

    await expect(page.locator(".shopping_cart_link")).toHaveText("3");

})

test("cart", async ({ page }) => {

    await cartpage.Cart();
    await expect(page).toHaveURL(/cart/);

})

users.forEach(user => {

    test(`Checkout1 for ${user.firstname} ${user.lastname} ${user.postal}`, async ({ page }) => {

        await poductpage.addproduct("Sauce Labs Backpack");

        await cartpage.Cart();

        await checkoutpage.checkout1();

        await checkoutpage.personalinfo(

            user.firstname,
            user.lastname,
            user.postal

        )



        await checkoutpage.finishpage();
        await expect(page.locator(".complete-header")).toBeVisible();
        await expect(page.locator(".complete-header")).toHaveText("Thank you for your order!");
        await checkoutpage.backproduct();
    })
})
