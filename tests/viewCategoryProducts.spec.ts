import { test } from '@playwright/test';
import { HomePage } from '../pages/homePage';

test('View Category Products', async ({ page }) => {

    const homePage = new HomePage(page);

    await homePage.navigate();
    await homePage.verifyHomePage();
    await homePage.verifyCategoriesVisible();
    await homePage.clickWomenCategory();
    await homePage.clickDressCategory();
    await homePage.clickMenCategory();
    await homePage.clickTshirtsCategory();
});