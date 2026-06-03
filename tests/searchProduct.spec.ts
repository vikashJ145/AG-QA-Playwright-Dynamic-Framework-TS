import { test } from '@playwright/test';
import { HomePage } from '../pages/homePage';
import { ProductsPage } from '../pages/productPage';

test('Search Product', async ({ page }) => {

    const homePage = new HomePage(page);
    const productsPage = new ProductsPage(page);

    await homePage.navigate();
    await homePage.verifyHomePage();
    await productsPage.clickProducts();
    await productsPage.verifyAllProductsPage();
    await productsPage.searchProduct('Blue Top');
    await productsPage.verifySearchedProductsHeading();
    await productsPage.verifySearchedProductsAreVisible();
});