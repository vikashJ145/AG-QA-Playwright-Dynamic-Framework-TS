import { test } from '@playwright/test';
import { HomePage } from '../pages/homePage';
import { LoginPage } from '../pages/loginPage';

test('Register User with Existing Email', async ({ page }) => {

    const homePage = new HomePage(page);
    const loginPage = new LoginPage(page);

    await homePage.navigate();
    await homePage.verifyHomePage();
    await homePage.clickSignupLogin();
    await loginPage.verifyNewUserSignupVisible();
    await loginPage.enterSignupDetails('Anuj Gupta', 'anuj101@gmail.com');
    // await loginPage.clickSignupButton();
    await loginPage.verifyExistingEmailError();
});