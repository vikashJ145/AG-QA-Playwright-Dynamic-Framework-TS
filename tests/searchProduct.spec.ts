import { test } from '@playwright/test';
import { HomePage } from '../pages/homePage';
import { ProductPage } from '../pages/productPage';

test('Search Product', async ({ page }) => {

    const homePage = new HomePage(page);
    const productPage = new ProductPage(page);

    await homePage.navigate();
    await homePage.verifyHomePage();
    await productPage.clickProducts();
    await productPage.verifyAllProductsPage();
    await productPage.searchProduct('Blue Top');
    await productPage.verifySearchedProductsHeading();
    await productPage.verifySearchedProductsAreVisible();
});