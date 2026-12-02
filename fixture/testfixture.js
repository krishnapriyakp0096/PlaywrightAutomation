import {test,expect} from '@playwright/test'

export const customtest  = test.extend(

{
    testdataForregistration  :
    {
        "firstname"  : "automation3" ,
        "lastname" : "test3",
        "address" : "qwerty",
        "city" : "qwer",
        "state" : "kghfgh",
        "zipcode": "123123",
        "phonenumber" : "5555555555",
        "ssn" : "4444",
       "username" : "tester3",
        "password" : "tester3",
        "confirmpassword" : "tester3"
    }
}
);

export {expect};