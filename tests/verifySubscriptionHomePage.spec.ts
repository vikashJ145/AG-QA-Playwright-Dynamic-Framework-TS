import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/homePage';

test('Verify Subscription in Home Page', async ({ page }) => {

    const homePage = new HomePage(page);

    await homePage.navigate();
    await homePage.verifyHomePage();
    await homePage.scrollToFooter();
    await homePage.verifySubscriptionHeading();
    await homePage.subscribe('rahul@test.com');
    await homePage.verifySubscriptionSuccessMessage();
});