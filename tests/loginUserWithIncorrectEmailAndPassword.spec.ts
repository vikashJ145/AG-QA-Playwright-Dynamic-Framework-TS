import { test } from '@playwright/test';
import { HomePage } from '../pages/homePage';
import { LoginPage } from '../pages/loginPage';
import { generateEmail, generateInvalidEmail, generateInvalidPassword } from '../utils/randomData';

test('Login User With incorrect Email And Password', async ({ page }) => {

    const homePage = new HomePage(page);
    const loginPage = new LoginPage(page);
    const invalidEmail = generateInvalidEmail();
    const invalidPassword = generateInvalidPassword();

    await homePage.navigate();
    await homePage.verifyHomePage();
    await homePage.clickSignupLogin();
    await loginPage.verifyLoginPage();
    await loginPage.login(invalidEmail, invalidPassword);
    await loginPage.verifyInvalidLoginError();
});