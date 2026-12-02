export class OpenNewAccountPage
{
    constructor(page)
    {
        this.page=page
        this.userName= page.locator("//input[@name='username']")
        this.Password= page.locator("//input[@name='password']")
        this.loginButton=  page.locator("//input[@value='Log In']")

        this.openNewAccountLink=  page.getByRole('link', { name: 'Open New Account' })
        this.accountTypeDropDown1= page.selectOption("//input[@value='CHECKING']")
        this.accountTypeDropDown2= page.selectOption("//input[@value='SAVINGS']")

    }
    async loginToApplication(username,password)
    {
        await this.userName.fill(username)
        await this.Password.fill(password)
        await this.loginButton.click()
    }

    async openNewAccount()
    {
         await this.openNewAccountLink.click()
    }

    async accountType(
        {
            await page.locator("//select[@id='type']")
        }
    )
}