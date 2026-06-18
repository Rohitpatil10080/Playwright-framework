class SauceProductPage
{
    constructor(page)
    {
         this.allItems = page.locator(".inventory_item");
    }
    async addproduct(productname) {

        const count = await this.allItems.count();

        for (let i = 0; i < count; i++) {

            const item = this.allItems.nth(i);
            const name = await item.locator(".inventory_item_name").textContent();

            if (name.trim() === productname) {

                await item.locator("button").click();
                break;
            }
        }
    }
}
module.exports={SauceProductPage};