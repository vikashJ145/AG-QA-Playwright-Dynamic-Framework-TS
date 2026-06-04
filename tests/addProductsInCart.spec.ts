import { test } from '@playwright/test';
import { HomePage } from '../pages/homePage';
import { ProductsPage } from '../pages/productPage';
import { CartPage } from '../pages/cartPage';

test('Add Products In Cart', async ({ page }) => {

    const homePage = new HomePage(page);
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);

    await homePage.navigate();
    await homePage.verifyHomePage();
    await productsPage.clickProducts();
    await productsPage.addFirstProductToCart();
    await productsPage.clickContinueShopping();
    await productsPage.addSecondProductToCart();
    await productsPage.clickViewCart();
    await cartPage.verifyBothProductsAddedToCart();
    await cartPage.verifyProductPrices();
    await cartPage.verifyProductQuantities();
    await cartPage.verifyProductTotalPrices();
});