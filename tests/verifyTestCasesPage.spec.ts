import { test } from '@playwright/test';
import { HomePage } from '../pages/homePage';

test('Verify Test Cases Page', async ({ page }) => {

    const homePage = new HomePage(page);

    await homePage.navigate();
    await homePage.verifyHomePage();
    await homePage.clickTestCasesButton();
    await homePage.verifyTestCasesPage();
});