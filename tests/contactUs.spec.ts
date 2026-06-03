import { test } from '@playwright/test';
import { HomePage } from '../pages/homePage';

test('Contact Us', async ({ page }) => {

    const homePage = new HomePage(page);
    await homePage.navigate();
    await homePage.verifyHomePage();
    await homePage.clickContactUs();
    await homePage.verifyGetInTouchHeading();
    await page.waitForLoadState('load');
    await homePage.fillContactForm(
        'Rahul',
        'rahul@test.com',
        'Playwright Testing',
        'This is a test message'
    );

    await Promise.all([
        homePage.handleAlertPopup(),
        homePage.clickSubmit()
    ]);

    await homePage.verifyContactSuccessMessage();
}
)
