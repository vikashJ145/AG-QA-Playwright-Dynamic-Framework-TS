import { Page, Locator, expect } from '@playwright/test';

export class AccountPage {

    private accountCreatedText: Locator;
    private continueButton: Locator;
    private loggedInUserText: Locator;
    private deleteAccountButton: Locator;
    private accountDeletedText: Locator;
    private logoutButton: Locator;
    private createAccountButton: Locator;

    constructor(private page: Page) {

        this.accountCreatedText = page.getByRole('heading', { name: 'Account Created!' })
        this.continueButton = page.locator("a[data-qa='continue-button']");
        this.loggedInUserText = page.locator("//a[text()=' Logged in as ']");
        this.deleteAccountButton = page.locator("a[href='/delete_account']");
        this.accountDeletedText = page.locator("//b[text()='Account Deleted!']");
        this.logoutButton = page.locator("a[href='/logout']");
        this.createAccountButton = page.locator('[data-qa="create-account"]');
    }

    async verifyAccountCreated() {
        await expect(this.accountCreatedText).toBeVisible();
    }

    async clickContinue() {
        await this.continueButton.click();
    }

    async verifyLoggedIn() {
        await expect(this.loggedInUserText).toBeVisible();
    }

    async deleteAccount() {
        await this.deleteAccountButton.click();
    }

    async verifyDeleted() {
        await expect(this.accountDeletedText).toContainText('ACCOUNT DELETED!');
    }

    async clickLogout() {
        await this.logoutButton.click();
    }

    async clickCreateAccountButton() {
        await this.createAccountButton.isVisible();
        await this.createAccountButton.click();
    }

    async clickContinueButton() {
        await this.continueButton.click();
    }

    async clickDeleteAccountButton() {
        await this.deleteAccountButton.click();
    }

    async verifyAccountDeleted() {
        await expect(this.accountDeletedText).toBeVisible();
    }

}