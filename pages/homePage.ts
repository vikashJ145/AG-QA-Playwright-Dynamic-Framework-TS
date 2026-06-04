import { Page, Locator, expect } from '@playwright/test';

export class HomePage {

    private signupLoginButton: Locator;
    private testCasesButtonLocator: Locator;
    private subscriptionHeading: Locator;
    private subscriptionEmailInput: Locator;
    private subscribeButton: Locator;
    private successMessage: Locator;
    private contactUsButton: Locator;
    private getInTouchHeading: Locator;
    private nameInput: Locator;
    private emailInput: Locator;
    private subjectInput: Locator;
    private messageInput: Locator;
    private submitButton: Locator;
    private cartButton: Locator;
    private contactSuccessMessage: Locator;

    constructor(private page: Page) {

        this.signupLoginButton = page.locator("a[href='/login']");
        this.testCasesButtonLocator = page.locator("//a[text()=' Test Cases']");
        this.subscriptionHeading = page.locator("//h2[text()='Subscription']");
        this.subscriptionEmailInput = page.locator('//input[@id="susbscribe_email"]');
        this.subscribeButton = page.locator("#subscribe");
        this.successMessage = page.locator('.alert-success.alert');
        this.contactUsButton = page.getByRole('link', { name: 'Contact us' });
        this.getInTouchHeading = page.getByRole('heading', { name: 'Get In Touch' });
        this.nameInput = page.locator('[data-qa="name"]');
        this.emailInput = page.locator('[data-qa="email"]');
        this.subjectInput = page.locator('[data-qa="subject"]');
        this.messageInput = page.locator('[data-qa="message"]');
        this.submitButton = page.locator('[data-qa="submit-button"]');
        this.cartButton = page.getByRole('link', { name: 'Cart' });
        this.contactSuccessMessage = page.getByText('Success! Your details have been submitted successfully.');
    }

    async navigate() {
        await this.page.goto('https://automationexercise.com/');
    }

    async verifyHomePage() {
        await expect(this.page).toHaveTitle(/Automation Exercise/);
    }

    async clickSignupLogin() {
        await this.signupLoginButton.click();
    }

    async clickTestCasesButton() {
        await this.testCasesButtonLocator.click();
    }

    async verifyTestCasesPage() {
        await expect(this.page).toHaveURL(/test_cases/);
    }

    async scrollToFooter() {
        await this.page.locator('footer').scrollIntoViewIfNeeded();
    }

    async verifySubscriptionHeading() {
        await expect(this.subscriptionHeading).toBeVisible();
    }

    async subscribe(email: string) {
        await this.subscriptionEmailInput.fill(email);
        await this.subscribeButton.click();
    }

    async verifySubscriptionSuccessMessage() {
        await expect(this.successMessage).toBeVisible();
    }

    async clickContactUs() {
        await this.contactUsButton.click();
    }

    async verifyGetInTouchHeading() {
        await expect(this.getInTouchHeading).toBeVisible();
    }

    async fillContactForm(
        name: string,
        email: string,
        subject: string,
        message: string
    ) {
        await this.nameInput.fill(name);
        await this.emailInput.fill(email);
        await this.subjectInput.fill(subject);
        await this.messageInput.fill(message);
    }

    async clickSubmit() {
        await this.submitButton.scrollIntoViewIfNeeded();
        await this.submitButton.click();
    }

    async handleAlertPopup() {
        const dialog = await this.page.waitForEvent('dialog');
        console.log('Popup Message:', dialog.message());
        await dialog.accept();

    }

    async verifyContactSuccessMessage() {
        const successMessageLocator = this.contactSuccessMessage.first();
        await expect(successMessageLocator).toBeVisible();
    }

    async clickCart() {
        await this.cartButton.click();
    }
}
