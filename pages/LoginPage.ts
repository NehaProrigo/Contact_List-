import {Page,Locator,expect} from '@playwright/test';

export class LoginPage{

    //page:Page
    username:Locator
    password:Locator;
    loginSubmit:Locator;
    signupbtn:Locator;
    Email:Locator;
    FirstName:Locator;
    LastName:Locator;
    Password:Locator;
    SubmitBtn:Locator;
    logoutBtn:Locator
    errorMsg:Locator

constructor(private page:Page)
{

        this.page=page;
        this.username=this.page.locator("#email");
        this.password=this.page.locator("#password");
        this.loginSubmit=this.page.locator("#submit")
        this.signupbtn=this.page.locator("#signup")
        this.FirstName=this.page.locator("#firstName");
        this.LastName=this.page.locator("#lastName");
        this.Email=this.page.locator("#email");
        this.Password=this.page.locator("#password");
        this.SubmitBtn=this.page.locator("#submit");
        this.logoutBtn=this.page.locator("#logout")
        this.errorMsg=this.page.locator("#error")

}
async navigate()
{
    await this.page.goto("/login");
}


async fillFirstName(name:string)
{
    await this.FirstName.fill(name);
}
async fillLastName(name:string)
{
    await this.LastName.fill(name);
}
async fillSignUpEmail(email :string)
{
    await this.Email.fill(email)
}
async fillSignUpPassword(password :string)
{
    await this.Password.fill(password)

}
async clickSubmit()
{
    await this.SubmitBtn.click();
}
async clickSignUpBtn()
{
    await this.signupbtn.click()
}
async fillLoginUserName(username : string)
{
    await this.username.fill(username)
}
async fillloginPassword(password: string)
{
    await this.password.fill(password)
}

async clickLoginSubmit()
{
    await this.loginSubmit.click()
}

async verifyLoginFailed() {
    await expect(this.errorMsg).toBeVisible();
  }

  async getErrorMessage() {
  return await this.errorMsg.innerText();
}

async verifyError(message: string) {
//This waits for the element to appear AND checks the text in one line
await expect(this.errorMsg).toHaveText(message);
  }


async signUp(email:string,password:string)
{
/*
    await this.signupbtn.click()
    await this.FirstName.fill("Test")
    await this.LastName.fill("User")
    await this.Email.fill(email)
    await this.Password.fill(password)
    await this.SubmitBtn.click()
  */
    await this.clickSignUpBtn()
     await this.fillFirstName("Test")
     await this.fillLastName("User")
     await this.fillSignUpEmail(email)
     await this.fillSignUpPassword(password)
     await this.clickSubmit()
}



async login(username:string,password:string)
{
    /*
    await this.username.fill(username)
    await this.password.fill(password)
    await this.loginSubmit.click()
    */
   await this.fillLoginUserName(username)
   await this.fillloginPassword(password)
   await this.clickLoginSubmit()
}
async logout()
{
    await this.logoutBtn.click()

}

}