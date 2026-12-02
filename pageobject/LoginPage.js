export class LoginPage
{
    constructor(page)
    {
        this.page=page
        this.userName= page.locator("//input[@name='username']")
        this.Password= page.locator("//input[@name='password']")
        this.loginButton=  page.locator("//input[@value='Log In']")
    }
    async loginToApplication(username,password)
    {
        await this.userName.fill(username)
        await this.Password.fill(password)
        await this.loginButton.click()
    }
}