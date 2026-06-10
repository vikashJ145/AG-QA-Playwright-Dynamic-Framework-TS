import { test } from '@playwright/test';
import { HomePage } from '../pages/homePage';
import { ProductPage } from '../pages/productPage';

test('View Cart Brand Products', async ({ page }) => {

    const homePage = new HomePage(page);
    const productPage = new ProductPage(page);

    await homePage.navigate();
    await homePage.verifyHomePage();
    await productPage.clickProducts();
    await productPage.clickPoloBrand();
    await productPage.clickMadameBrand();
})