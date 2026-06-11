import { test } from '@playwright/test'
import { HomePage } from '../pages/homePage'

test('Verify Scroll Up using Arrow button and Scroll Down functionality', async ({ page }) => {

    const homePage = new HomePage(page);

    await homePage.navigate();
    await homePage.verifyHomePage();
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await homePage.verifySubscriptionHeading();
    await homePage.clickScrollUpArrow();
    await page.evaluate(() => window.scrollTo(0, 0));
    await homePage.verifyHomePageText();
})