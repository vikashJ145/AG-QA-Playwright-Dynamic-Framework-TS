import { Page, Locator } from '@playwright/test';

export class SignupPage {

    // Locators
    private genderRadioButton: Locator;
    private passwordInput: Locator;
    private dayDropdown: Locator;
    private monthDropdown: Locator;
    private yearDropdown: Locator;
    private newsletterCheckbox: Locator;
    private specialOffersCheckbox: Locator;
    private firstNameInput: Locator;
    private lastNameInput: Locator;
    private companyInput: Locator;
    private addressInput: Locator;
    private address2Input: Locator;
    private countryDropdown: Locator;
    private stateInput: Locator;
    private cityInput: Locator;
    private zipcodeInput: Locator;
    private mobileNumberInput: Locator;

    constructor(private page: Page) {

        this.genderRadioButton = page.locator('#id_gender1');
        this.passwordInput = page.locator('#password');
        this.dayDropdown = page.locator('#days');
        this.monthDropdown = page.locator('#months');
        this.yearDropdown = page.locator('#years');
        this.newsletterCheckbox = page.locator('#newsletter');
        this.specialOffersCheckbox = page.locator('#optin');
        this.firstNameInput = page.locator('#first_name');
        this.lastNameInput = page.locator('#last_name');
        this.companyInput = page.locator('#company');
        this.addressInput = page.locator('#address1');
        this.address2Input = page.locator('#address2');
        this.countryDropdown = page.locator('#country');
        this.stateInput = page.locator('#state');
        this.cityInput = page.locator('#city');
        this.zipcodeInput = page.locator('#zipcode');
        this.mobileNumberInput = page.locator('#mobile_number');
    }

    async fillAccountInformation(data: any) {

        await this.genderRadioButton.check();
        await this.passwordInput.fill(data.password);
        await this.dayDropdown.selectOption('10');
        await this.monthDropdown.selectOption('5');
        await this.yearDropdown.selectOption('1998');
        await this.newsletterCheckbox.check();
        await this.specialOffersCheckbox.check();
        await this.firstNameInput.fill(data.firstName);
        await this.lastNameInput.fill(data.lastName);
        await this.companyInput.fill(data.company);
        await this.addressInput.fill(data.address);
        await this.address2Input.fill(data.address2);
        await this.countryDropdown.selectOption(data.country);
        await this.stateInput.fill(data.state);
        await this.cityInput.fill(data.city);
        await this.zipcodeInput.fill(data.zipcode);
        await this.mobileNumberInput.fill(data.mobile);
    }
}