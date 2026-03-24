import { Page,Locator,expect} from "@playwright/test";
//import { ADDRGETNETWORKPARAMS } from "dns";
export class ContactPage{
    //page:Page;
    Newcontact:Locator;
    firstName_contact:Locator;
    lastName_contact:Locator;
    DOB:Locator;
    Email_contact:Locator
    Phone_no:Locator
    address1:Locator
    address2:Locator
    city:Locator
    state:Locator
    postalcode:Locator
    country:Locator
    submit_contact:Locator


    constructor(private page:Page)
    {
        //this.page=page;
        //this.Newcontact=this.page.locator("#add-contact");
        this.Newcontact=this.page.getByRole('button', { name: 'Add a New Contact' });
        this.firstName_contact=this.page.locator("#firstName");
        this.lastName_contact=this.page.locator("#lastName");
        this.DOB=this.page.locator("#birthdate")
        this.Email_contact=this.page.locator("#email")
        this.Phone_no=this.page.locator("#phone")
        this.address1=this.page.locator("#street1")
        this.address2=this.page.locator("#street2")
        this.city=this.page.locator("#city")
        this.state=this.page.locator("#stateProvince")
        this.postalcode=this.page.locator("#postalCode")
        this.country=this.page.locator("#country")
        this.submit_contact=this.page.locator("#submit")





    }
    
async fillContactFirstName(name:string)
{
    await this.firstName_contact.fill(name);
}

async fillContactLastName(name:string){
    await this.lastName_contact.fill(name) 
}

async birthday(birthday:string){
    await this.DOB.fill(birthday)
}

async fillContactEmail(email:string){
    await this.Email_contact.fill(email)
}
async fillPhoneNo(phone :string)
{
    await this.Phone_no.fill(phone)
}

async fillAddress1(streetAddress1 :string)
{
    await this.Phone_no.fill(streetAddress1)
}

async fillAddress2(streetAddress2 :string)
{
    await this.address2.fill(streetAddress2)
}

async fillCity(city :string)
{
    await this.city.fill(city)
}

async fillState(state :string)
{
    await this.state.fill(state)
}

async fillPostalCode(postalcode :string)
{
    await this.postalcode.fill(postalcode)
}

async fillCountry(country :string)
{
    await this.country.fill(country)
}

async clickSubmitBtn()
{
    await this.submit_contact.click()
}
async clickNewContact(){
    await this.Newcontact.click()
}

async addContact(contact : any)
    {
        /*
        await this.Newcontact.click()
        //await this.Newcontact.waitFor({ state: 'visible' });
        //await this.Newcontact.click();
        await this.firstName_contact.fill(contact.firstName)
        await this.lastName_contact.fill(contact.lastName)
        await this.DOB.fill(contact.birthday)
        await this.Email_contact.fill(contact.email)
        await this.Phone_no.fill(contact.phone)
        await this.address1.fill(contact.streetAdd1)
        await this.address2.fill(contact.streetAdd2)
        await this.city.fill(contact.city)
        await this.state.fill(contact.state)
        await this.postalcode.fill(contact.postalCode)
        await this.country.fill(contact.country)
        await this.submit_contact.click()
    */
        await this.clickNewContact()
        await this.fillContactFirstName(contact.firstName)
        await this.fillContactLastName(contact.lastName)
        await this.birthday(contact.birthday)
        await this.fillContactEmail(contact.email)
        await this.fillPhoneNo(contact.phone)
        await this.fillAddress1(contact.streetAdd1)
        await this.fillAddress2(contact.streetAdd2)
        await this.fillCity(contact.city)
        await this.fillState(contact.state)
        await this.fillPostalCode(contact.postalCode)
        await this.fillCountry(contact.country)
        await this.clickSubmitBtn()   
    
    }


async verifyContact(name: string) {
     await expect(this.page.locator('table')).toContainText(name,{ timeout: 10000 });
     } 
    
/*
     async addContact(contact : any)
    {
        await this.Newcontact.click()
        //await this.Newcontact.waitFor({ state: 'visible' });
        //await this.Newcontact.click();
        await this.firstName_contact.fill(contact.firstName)
        await this.lastName_contact.fill(contact.lastName)
        await this.DOB.fill(contact.birthday)
        await this.Email_contact.fill(contact.email)
        await this.Phone_no.fill(contact.phone)
        await this.address1.fill(contact.streetAdd1)
        await this.address2.fill(contact.streetAdd2)
        await this.city.fill(contact.city)
        await this.state.fill(contact.state)
        await this.postalcode.fill(contact.postalCode)
        await this.country.fill(contact.country)
        await this.submit_contact.click()
    
}*/
    
    }






