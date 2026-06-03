import { test } from '@playwright/test';
import { HomePage } from '../pages/homePage';
import { LoginPage } from '../pages/loginPage';
import { AccountPage } from '../pages/accountPages';

test('Login User With Correct Email And Password', async ({ page }) => {

    const homePage = new HomePage(page);
    const loginPage = new LoginPage(page);

    await homePage.navigate();
    await homePage.verifyHomePage();
    await homePage.clickSignupLogin();
    await loginPage.verifyLoginPage();
    await loginPage.login('anuj101@gmail.com', 'Anuj@123');

});