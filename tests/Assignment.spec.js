const { test,expect } = require("@playwright/test")

test('login',async({page})=>{

    const show="Test Event ${Date.now()}";

page.goto("https://eventhub.rahulshettyacademy.com/login");
await page.locator("[href*='/register']").click();
await page.getByPlaceholder("you@email.com").fill("rohit12@gmail.com");
await page.getByPlaceholder("Min 8 chars, uppercase, number & symbol").fill("Rohit@1234");
await page.getByPlaceholder("Repeat your password").fill("Rohit@1234");
await page.getByRole("button",{name: "Create Account"}).click();
await page.locator(".text-indigo-600").click();

await page.getByPlaceholder("you@email.com").fill("rohit12@gmail.com");
await page.getByLabel("password").fill("Rohit@1234");
await page.locator('#login-btn').click();
//await expect(page.getByRole('link', { name: /Events/i })).toBeVisible();

const event=await page.locator('#nav-events');
event.click();
await page.locator("[href*='/admin'] button").click();
const Title=await page.locator('#event-title-input').fill("Test Event ${Date.now test()}");
await page.getByPlaceholder("Describe the event…").fill("test");
await page.locator("#category").selectOption("Sports");
await page.locator('#city').fill("pune");
await page.getByLabel("Venue").fill("Kolhapur");
await page.pause();
await page.getByLabel("Event Date & Time").fill("2027-06-15T10:30");
await page.getByLabel("Price ($)").fill("100");
await page.getByLabel("Total Seats").fill("500");
await page.getByLabel("Image URL (optional)").fill("https://test.com");
await page.locator("#add-event-btn").click();
await expect(page.getByText('Event created!')).toBeVisible();
await event.click();





})

test('Eventpage',async({page})=>{

    await page.goto("https://eventhub.rahulshettyacademy.com/events");
    const eventCards=await page.locator("[data-testid='event-card']");
    await expect(eventCards.first()).toBeVisible();

    const targetcard=eventCards.filter({hasText: "Test Event ${Date.now()}"})
    await expect(targetcard).toBeVisible({ timeout: 5000 });

   await targetCard.getByTestId('book-now-btn').click();
})

