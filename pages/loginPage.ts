import { Page, Locator, expect } from '@playwright/test';

export class LoginPage {

    // Locators
    private signupNameInput: Locator;
    private signupEmailInput: Locator;
    private signupButton: Locator;

    private loginHeader: Locator;
    private loginEmailInput: Locator;
    private loginPasswordInput: Locator;
    private loginButton: Locator;
    private loginErrorMessage: Locator;
    private newUserSignupText: Locator;
    private existingEmailError: Locator;

    constructor(private page: Page) {

        // Signup Locators
        this.signupNameInput = page.locator("input[data-qa='signup-name']");
        this.signupEmailInput = page.locator("input[data-qa='signup-email']");
        this.signupButton = page.locator("button[data-qa='signup-button']");

        // Login Locators
        this.loginHeader = page.locator("text='Login to your account'");
        this.loginEmailInput = page.locator("input[data-qa='login-email']");
        this.loginPasswordInput = page.locator("input[data-qa='login-password']");
        this.loginButton = page.locator("button[data-qa='login-button']");
        this.loginErrorMessage = page.locator("p[style='color: red;']");
        this.newUserSignupText = page.getByText('New User Signup!');
        this.existingEmailError = page.getByText('Email Address already exist!');
    }

    async enterSignupDetails(name: string, email: string) {

        await this.signupNameInput.fill(name);
        await this.signupEmailInput.fill(email);
        await this.signupButton.click();
    }

    async verifyLoginPage() {
        await expect(this.loginHeader).toBeVisible();
    }

    async login(email: string, password: string) {

        await this.loginEmailInput.fill(email);
        await this.loginPasswordInput.fill(password);
        await this.loginButton.click();
    }

    async verifyInvalidLoginError() {
        await expect(this.loginErrorMessage).toContainText('Your email or password is incorrect!');
    }

    async verifyNewUserSignupVisible() {
        await expect(this.newUserSignupText).toBeVisible();
    }

    // async enterSignupDetails(name: string, email: string) {
    //     await this.signupNameInput.fill(name);
    //     await this.signupEmailInput.fill(email);
    // }

    // async clickSignupButton() {
    //     await this.signupButton.click();
    // }

    async verifyExistingEmailError() {
        await expect(this.existingEmailError).toBeVisible();
    }
}