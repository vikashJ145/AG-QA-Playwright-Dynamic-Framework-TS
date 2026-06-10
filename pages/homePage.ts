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
    private categorySection: Locator;
    private womenCategory: Locator;
    private dressCategory: Locator;
    private menCategory: Locator;
    private tshirtsCategory: Locator;
    private scrollUp: Locator;
    private homePageText: Locator;
    private recommendedItemsText: Locator;
    private addToCart: Locator;
    private viewCart: Locator;
    private productAddedToTheCart: Locator;
    private testCasesTitle: Locator;
    private addedLabel: Locator;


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
        this.categorySection = page.getByText('Category');
        this.womenCategory = page.locator('//a[@href="#Women"]');
        this.dressCategory = page.locator('//a[@href="/category_products/1"]');
        this.menCategory = page.locator('//a[@href="#Men"]');
        this.tshirtsCategory = page.locator('//a[@href="/category_products/3"]');
        this.scrollUp = page.locator('//i[@class="fa fa-angle-up"]');
        this.homePageText = page.locator('//img[@src="/static/images/home/logo.png"]');
        this.recommendedItemsText = page.getByText('recommended items');
        this.addToCart = page.locator("(//h2[text()='recommended items']/..//a[text()='Add to cart'])[4]");
        this.viewCart = page.locator("//u[text()='View Cart']");
        this.productAddedToTheCart = page.locator('//td[@class="cart_description"]//a[text()="Stylish Dress"]');
        this.testCasesTitle = page.locator('//b[text()="Test Cases"]');
        this.addedLabel = page.getByText('Added!');
    }

    async navigate(url: string = '/') {
        for (let i = 1; i <= 3; i++) {
            try {
                await this.page.goto(url, {
                    waitUntil: 'domcontentloaded',
                    timeout: 60000
                });

                return;
            } catch (error) {
                if (i === 3) throw error;
            }
        }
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
        await expect(this.testCasesTitle).toBeVisible();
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

    async verifyCategoriesVisible() {
        await expect(this.categorySection).toBeVisible();
    }

    async clickWomenCategory() {
        await this.womenCategory.click();
    }

    async clickDressCategory() {
        await this.dressCategory.click();
    }

    async clickMenCategory() {
        await this.menCategory.click();
    }

    async clickTshirtsCategory() {
        await this.tshirtsCategory.click();
    }

    async clickScrollUpArrow() {
        await this.scrollUp.click();
    }

    async verifyHomePageText() {
        await expect(this.homePageText).toBeVisible();
    }

    async verifyRecommendedItemsText() {
        await expect(this.recommendedItemsText).toBeVisible();
    }

    async clickAddToCart() {
        await this.addToCart.click();
    }

    async clickViewCart() {
        await this.viewCart.click();
    }

    async verifyViewCart() {
        await expect(this.viewCart).toBeVisible();
    }

    async verifyProductIsAddedToCart() {
        await expect(this.productAddedToTheCart).toBeVisible();
    }

    async verifyAddedLabel() {
        await expect(this.addedLabel).toBeVisible();
    }
}
