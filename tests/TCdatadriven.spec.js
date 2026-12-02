//TC creation using the data given from the json file. Read and parse data  - datadriven.
import {test , expect} from '@playwright/test'
import { POManager } from '../pageobject/POManager'
import testdata from '../utils/data.json' assert {type: 'json'}

for( const data of testdata  )
    {

test(`register ${data.username}`, async({page})=>
{
    const pomanager=new POManager(page)
    const homepage= pomanager.getHomePage()
    await homepage.goTo()
    await homepage.clickOnRegisterLink() 

    const registrationpage=pomanager.getRegistrationpage()
    await registrationpage.registerUser(
        data.firstname,
        data.lastname,
        data.address,
        data.city, 
        data.state,
        data.zipcode,
        data.phonenumber,
        data.ssn,
        data.username,
        data.password,
        data.confirmpassword

    )
    await registrationpage.RegisterButtonClick()
  //validation
  await expect(page).toHaveURL('https://parabank.parasoft.com/parabank/register.htm')
}

)
}