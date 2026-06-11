import { test } from '@playwright/test';
import { HomePage } from '../pages/homePage';
import { ProductPage } from '../pages/productPage';
import { CartPage } from '../pages/cartPage';

test('Verify Product Quantity In Cart', async ({ page }) => {

    const homePage = new HomePage(page);
    const productPage = new ProductPage(page);
    const cartPage = new CartPage(page);

    await homePage.navigate();
    await homePage.verifyHomePage();
    await productPage.clickFirstViewProduct();
    await productPage.verifyProductDetailPage();
    await productPage.updateQuantity('4');
    await productPage.clickAddToCart();
    await productPage.clickViewCart();
    await cartPage.verifyProductQuantities('4');
});