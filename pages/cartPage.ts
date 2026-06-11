import { expect, Locator, Page } from '@playwright/test';

export class CartPage {

    private subscriptionHeading: Locator;
    private subscriptionEmailInput: Locator;
    private subscribeButton: Locator;
    private successMessage: Locator;
    private footer: Locator;
    private cartProducts: Locator;
    private productPrices: Locator;
    private productQuantity: Locator;
    private totalPrice: Locator;
    private quantity: Locator;

    constructor(page: Page) {
        this.footer = page.locator('footer');
        this.subscriptionHeading = page.locator("//h2[text()='Subscription']");
        this.subscriptionEmailInput = page.locator("//input[@id='susbscribe_email']");
        this.subscribeButton = page.locator("//button[@id='subscribe']");
        this.successMessage = page.getByText('You have been successfully subscribed!');
        this.cartProducts = page.locator('tr[id^="product-"]');
        this.productPrices = page.locator('.cart_price');
        this.productQuantity = page.locator('.cart_quantity');
        this.totalPrice = page.locator('.cart_total');
        this.quantity = page.locator('.cart_quantity button');
    }

    async scrollToFooter() {
        await this.footer.scrollIntoViewIfNeeded();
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

    async verifyBothProductsAddedToCart() {
        await expect(this.cartProducts).toHaveCount(2);
    }

    async verifyProductPrices() {
        await expect(this.productPrices.first()).toBeVisible();
        await expect(this.productPrices.nth(1)).toBeVisible();
    }

    async verifyProductQuantities(expectedQuantity: string) {
        const count = await this.productQuantity.count();

        for (let i = 0; i < count; i++) {
            await expect(this.productQuantity.nth(i))
                .toContainText(expectedQuantity);
        }
    }

    // async verifyProductQuantities() {
    //     // await expect(this.productQuantity).toHaveText(quantity);
    //     await expect(this.productQuantity.first()).toContainText('1');
    //     await expect(this.productQuantity.nth(1)).toContainText('1');
    // }

    async verifyProductTotalPrices() {
        await expect(this.totalPrice.first()).toBeVisible();
        await expect(this.totalPrice.nth(1)).toBeVisible();
    }

    async verifyProductQuantity(expectedQuantity: string) {
        await expect(this.quantity).toHaveText(expectedQuantity);
    }
}