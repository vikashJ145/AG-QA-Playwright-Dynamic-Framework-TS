import { expect, Locator, Page } from '@playwright/test';

export class ProductsPage {

    private searchInput: Locator;
    private searchButton: Locator;
    private searchedProductsTitle: Locator;
    private productCards: Locator;
    private productsButton: Locator;
    private productList: Locator;
    private firstViewProductButton: Locator;
    private productName: Locator;
    private productCategory: Locator;
    private productPrice: Locator;
    private productAvailability: Locator;
    private productCondition: Locator;
    private productBrand: Locator;
    private firstProduct: Locator;
    private secondProduct: Locator;
    private firstAddToCartButton: Locator;
    private secondAddToCartButton: Locator;
    private continueShoppingButton: Locator;
    private viewCartButton: Locator;

    constructor(private page: Page) {
        this.searchInput = page.locator("//input[@id='search_product']");
        this.searchButton = page.locator("//button[@id='submit_search']");
        this.searchedProductsTitle = page.getByText('Searched Products');
        this.productCards = page.locator('.features_items .product-image-wrapper');
        this.productsButton = page.getByRole('link', { name: 'Products' });
        this.productList = page.locator('.features_items .product-image-wrapper');
        this.firstViewProductButton = page.locator('a[href*="/product_details/"]').first();
        this.productName = page.locator("//h2[text()='Blue Top']");
        this.productCategory = page.locator('.product-information p').first();
        this.productPrice = page.locator("//span[text()='Rs. 500']");
        this.productAvailability = page.getByText('Availability: In Stock');
        this.productCondition = page.getByText('Condition: New');
        this.productBrand = page.getByText("Brand: Polo");
        this.firstProduct = page.locator('.product-image-wrapper').nth(0);
        this.secondProduct = page.locator('.product-image-wrapper').nth(1);
        this.firstAddToCartButton = page.locator('.product-overlay .add-to-cart').nth(0);
        this.secondAddToCartButton = page.locator('.product-overlay .add-to-cart').nth(1);
        this.continueShoppingButton = page.locator('button[data-dismiss="modal"]');
        this.viewCartButton = page.getByRole('link', { name: 'View Cart' });
    }

    async verifyAllProductsPage() {
        await expect(this.page).toHaveURL(/products/);
    }

    async searchProduct(productName: string) {
        await this.searchInput.fill(productName);
        await this.searchButton.click();
    }

    async verifySearchedProductsHeading() {
        await expect(this.searchedProductsTitle).toBeVisible();
    }

    async clickProducts() {
        await this.productsButton.click();
    }

    async verifySearchedProductsAreVisible() {
        await expect(this.productCards.first()).toBeVisible();
    }

    async verifyProductsListVisible() {
        await expect(this.productList.first()).toBeVisible();
    }

    async clickFirstViewProduct() {
        await this.firstViewProductButton.click();
    }

    async verifyProductDetailPage() {
        await expect(this.page).toHaveURL(/product_details/);
    }

    async verifyProductDetails() {
        await expect(this.productName).toBeVisible();
        await expect(this.productCategory).toBeVisible();
        await expect(this.productPrice).toBeVisible();
        await expect(this.productAvailability).toBeVisible();
        await expect(this.productCondition).toBeVisible();
        await expect(this.productBrand).toBeVisible();
    }

    async addFirstProductToCart() {
        await this.firstProduct.hover();
        await this.firstAddToCartButton.click();
    }

    async clickContinueShopping() {
        await this.continueShoppingButton.click();
    }

    async addSecondProductToCart() {
        await this.secondProduct.hover();
        await this.secondAddToCartButton.click();
    }

    async clickViewCart() {
        await this.viewCartButton.click();
    }
}