class InventoryPage {
  constructor(page) {
    this.page = page;
    this.cartBadge = page.locator(".shopping_cart_badge");
    this.cartIcon = page.locator(".shopping_cart_link");
  }

  async addProduct(productName) {
    const productCard = this.page.locator(".inventory_item", {
      hasText: productName
    });

    await productCard.locator("button", { hasText: "Add to cart" }).click();
  }

  async openCart() {
    await this.cartIcon.click();
  }
}

module.exports = {InventoryPage};