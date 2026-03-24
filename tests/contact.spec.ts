import { test, expect } from '@playwright/test'; 
import { LoginPage } from '../pages/LoginPage'; 
//import { ContactPage } from '../pages/ContactPage'; 
import { ContactPage } from '../pages/ContactPage';

import { user, contact } from '../utils/testData';


test.describe('Contact Scenarios', () => { 
    test.beforeEach(async ({ page }) => {
         const login = new LoginPage(page);
          await login.navigate(); 
          await login.signUp(user.email, user.password); 
        });
   
    

test('Add Contact', async ({ page }) => { 
    const contactPage = new ContactPage(page);

await contactPage.addContact(contact);
await contactPage.verifyContact(contact.firstName);

});

test('Add Multiple Contacts', async ({ page }) => { 
    const contactPage = new ContactPage(page);

for (let i = 0; i < 2; i++) {
  await contactPage.addContact({
    ...contact,
    email: `multi${i}${Date.now()}@mail.com`
  });
}

await contactPage.verifyContact(contact.firstName);

});

test.skip('Add contact with missing required fields', async ({ page }) => { 
   //Leave mandatory fields empty and Click Submit
   //Validation error shown
//Contact is not created 

});


test.skip('Update existing contact details', async ({ page }) => { 
   //Click on a contact
//Modify fields
//Save changes
//Expected Updated details displayed in list
});
});