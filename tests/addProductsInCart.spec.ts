import { test } from '@playwright/test';
import { HomePage } from '../pages/homePage';
import { ProductPage } from '../pages/productPage';
import { CartPage } from '../pages/cartPage';

test('Add Products In Cart', async ({ page }) => {

    const homePage = new HomePage(page);
    const productPage = new ProductPage(page);
    const cartPage = new CartPage(page);

    await homePage.navigate();
    await homePage.verifyHomePage();
    await productPage.clickProducts();
    await productPage.addFirstProductToCart();
    await productPage.clickContinueShopping();
    await productPage.addSecondProductToCart();
    await productPage.clickViewCart();
    await cartPage.verifyBothProductsAddedToCart();
    await cartPage.verifyProductPrices();
    await cartPage.verifyProductQuantities('1');
    await cartPage.verifyProductTotalPrices();
});