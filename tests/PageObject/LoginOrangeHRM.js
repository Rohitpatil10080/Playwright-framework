class LoginOrangeHRM {
    constructor(page) {
        this.page = page;
        this.username = page.locator("[name='username']");
        this.passwords = page.locator("[name='password']")
        this.submit = page.locator("[type='submit']");
        this.role= page.getByRole('link', {name: 'Admin'});
        this.label= page.locator("//div[@class='oxd-input-group oxd-input-field-bottom-space']//div//input[@class='oxd-input oxd-input--active']");
        this.dropdown=page.locator(".oxd-select-text--after").nth(0);
        this.option=page.locator("//label[normalize-space()='User Role']");
        this.employeename=page.getByPlaceholder("Type for hints...");
  
    }

    async goto() {
        await  this.page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

    }
    async getlogindetails(username, passwords) {
        await this.username.fill(username);
        await this.passwords.fill(passwords);
        await this.submit.click();

    }

    async getRole(label)
    {
       await this.role.click();
       await this.label.fill(label);

    }
    async selectdropdown(option,employeename)
    {
        await this.dropdown.click();
        await this.option.click();
        await this.employeename.fill(employeename);
    }
    
    


}
module.exports = { LoginOrangeHRM }; 