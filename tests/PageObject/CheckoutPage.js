class CheckoutPage {
  constructor(page) {
    this.page = page;

    this.firstName = page.locator("#first-name");
    this.lastName = page.locator("#last-name");
    this.zip = page.locator("#postal-code");

    this.continueBtn = page.locator("#continue");
    this.finishBtn = page.locator("#finish");

    this.successMsg = page.locator(".complete-header");
  }

  async fillDetails(firstName, lastName, zip) {
    await this.firstName.fill(firstName);
    await this.lastName.fill(lastName);
    await this.zip.fill(zip);

    await this.continueBtn.click();
  }

  async finish() {
    await this.finishBtn.click();
  }
}

module.exports = { CheckoutPage };