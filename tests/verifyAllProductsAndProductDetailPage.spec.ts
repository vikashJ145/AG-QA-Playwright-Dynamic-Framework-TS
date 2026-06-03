import { test } from '@playwright/test';
import { HomePage } from '../pages/homePage';
import { ProductsPage } from '../pages/productPage';

test('Verify All Products and Product Detail Page', async ({ page }) => {

    const homePage = new HomePage(page);
    const productsPage = new ProductsPage(page);

    await homePage.navigate();
    await homePage.verifyHomePage();
    await productsPage.clickProducts();
    await productsPage.verifyAllProductsPage();
    await productsPage.verifyProductsListVisible();
    await productsPage.clickFirstViewProduct();
    await productsPage.verifyProductDetailPage();
    await productsPage.verifyProductDetails();
});