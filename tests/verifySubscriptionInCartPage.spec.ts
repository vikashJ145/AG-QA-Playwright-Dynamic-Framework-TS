import { test } from '@playwright/test';
import { HomePage } from '../pages/homePage';
import { CartPage } from '../pages/cartPage';

test('Verify Subscription in Cart Page', async ({ page }) => {

    const homePage = new HomePage(page);
    const cartPage = new CartPage(page);

    await homePage.navigate();
    await homePage.verifyHomePage();
    await homePage.clickCart();
    await cartPage.scrollToFooter();
    await cartPage.verifySubscriptionHeading();
    await cartPage.subscribe('rahul@test.com');
    await cartPage.verifySubscriptionSuccessMessage();
});