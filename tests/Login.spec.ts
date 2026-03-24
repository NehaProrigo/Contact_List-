import { test, expect } from '@playwright/test'; 
import { LoginPage } from '../pages/LoginPage'; 
import { user } from '../utils/testData';
import { invalidUser } from '../utils/testData';
import { invalidPasswordUser } from '../utils/testData';
import { validUser } from '../utils/testData'

let login: LoginPage;
test.describe('Contact Scenarios', () => {
test.beforeEach(async ({ page }) => {
  login = new LoginPage(page);
  await login.navigate(); // runs before every test
});

test('User Signup', async ({ page }) => { 
    
const login = new LoginPage(page);

//await login.navigate(); 
//await this.fillFirstName(contact.firstName)
await login.signUp(user.email, user.password);
await expect(page).toHaveURL(/addUser/,{ timeout: 30000 });

});

test('User Login Scenario Valid User', async ({ page }) => { 
    
//const login = new LoginPage(page);

//await login.navigate(); 
//Login
await login.fillLoginUserName(validUser.email)
await login.fillloginPassword(validUser.password)
await login.clickLoginSubmit()

//await login.login(user.email, user.password); 
await expect(page).toHaveURL(/contactList/,{ timeout: 30000 });


});


test('Invalid username & valid Password', async ({ page }) => { 
    
//const login = new LoginPage(page);

//await login.navigate(); 
await login.login(invalidUser.email, invalidUser.password);

await expect(page).toHaveURL(/login/);
//assertion 
await login.verifyLoginFailed();
await login.getErrorMessage();
await login.verifyError("Incorrect username or password")

 
});



test('valid user & Invalid passord', async ({ page }) => { 
    
//const login = new LoginPage(page);

//await login.navigate(); 
await login.fillLoginUserName(invalidPasswordUser.email)
await login.fillloginPassword(invalidPasswordUser.password)
await login.clickLoginSubmit()

//assertion check for invalid user 
await login.verifyLoginFailed();
});

test.skip('Login validation - empty fields', async ({ page }) => {
// Scenario: User clicks submit without entering any data.
// // Verify: UI prevents submission or shows "Required" validation.
  });

test.skip('Session Persistence', async ({ page }) => {
// Scenario: Login, close browser/tab, reopen the app.
// // Verify: User is still logged in (checking Token/Cookie storage).
  });

test.skip('Invalid Data Format - Phone', async ({ page }) => {
    // Scenario: Enter "ABC-TEXT" in the phone number field.
    // Verify: Error message "Phone number is invalid" or "Numbers only".
  });
 
  test.skip('Invalid Data Format - Date of Birth', async ({ page }) => {
    // Scenario: Enter "99/99/9999" or "invalid-date" in the DOB field.
    // Verify: The system rejects the format or shows a date-picker error.
  });
  test.skip('Edit and Cancel - No Changes', async ({ page }) => {
    // Scenario: Change the City name, but click "Cancel" instead of "Submit".
    // Verify: The old City name remains; no API 'PUT' request was sent.
  });
  test.skip('Partial Update - Change One Field', async ({ page }) => {
    // Scenario: Open an existing contact and ONLY change the Phone number.
    // Verify: The name, email, and address stay the same, but the phone is updated.
  });

});







/*

test('User Signup and Login', async ({ page }) => { 
    
const login = new LoginPage(page);

await login.navigate(); 
await login.signUp(user.email, user.password);

await expect(page).toHaveURL(/contactList/,{ timeout: 30000 });

await login.logout();

await login.login(user.email, user.password); 
await expect(page).toHaveURL(/contactList/,{ timeout: 30000 }); 
});
*/
