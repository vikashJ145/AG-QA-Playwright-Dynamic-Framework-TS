import { test } from '@playwright/test';
import { HomePage } from '../pages/homePage';
import { ProductPage } from '../pages/productPage';

test('Verify All Products and Product Detail Page', async ({ page }) => {

    const homePage = new HomePage(page);
    const productPage = new ProductPage(page);

    await homePage.navigate();
    await homePage.verifyHomePage();
    await productPage.clickProducts();
    await productPage.verifyAllProductsPage();
    await productPage.verifyProductsListVisible();
    await productPage.clickFirstViewProduct();
    await productPage.verifyProductDetailPage();
    await productPage.verifyProductDetails();
});