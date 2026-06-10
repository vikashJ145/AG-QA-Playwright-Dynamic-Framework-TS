import { test } from '@playwright/test'
import { HomePage } from '../pages/homePage'

test('Add to cart from Recommended items', async ({ page }) => {

    const homePage = new HomePage(page);

    await homePage.navigate();
    await homePage.verifyHomePage();
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await homePage.verifyRecommendedItemsText();
    await homePage.clickAddToCart();
    await page.waitForLoadState('load');
    await homePage.verifyAddedLabel();
    await homePage.verifyViewCart();
    await homePage.clickViewCart();
    await homePage.verifyProductIsAddedToCart();
})