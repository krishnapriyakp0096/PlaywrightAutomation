//TC creation using the data given from the json file. Read and parse data  - datadriven.
import { POManager } from '../pageobject/POManager'
import {customtest as test,expect} from '../fixture/testfixture'

    test('register', async({page,testdataForregistration })=>
{
    const pomanager=new POManager(page)
    const homepage= pomanager.getHomePage()
    await homepage.goTo()
    await homepage.clickOnRegisterLink() 

    const registrationpage=pomanager.getRegistrationpage()
    await registrationpage.registerUser(
        testdataForregistration.lastname,
        testdataForregistration.address,
        testdataForregistration.city, 
        testdataForregistration.state,
        testdataForregistration.zipcode,
        testdataForregistration.phonenumber,
        testdataForregistration.ssn,
        testdataForregistration.username,
        testdataForregistration.password,
        testdataForregistration.confirmpassword

    )
    await registrationpage.RegisterButtonClick()
  //validation
  await expect(page).toHaveURL('https://parabank.parasoft.com/parabank/register.htm')
}

)
