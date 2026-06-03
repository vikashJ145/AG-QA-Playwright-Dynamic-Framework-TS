import { test } from '@playwright/test';
import { HomePage } from '../pages/homePage';
import { LoginPage } from '../pages/loginPage';
import { SignupPage } from '../pages/signupPages';
import { AccountPage } from '../pages/accountPages';
import { registerUser } from '../test-data/registerUserData';
import { generateEmail, generateInvalidEmail, generateInvalidPassword } from '../utils/randomData';


test('Register User', async ({ page }) => {

    const homePage = new HomePage(page);
    const loginPage = new LoginPage(page);
    const signupPage = new SignupPage(page);
    const accountPage = new AccountPage(page);
    const email = generateEmail();

    await homePage.navigate();
    await homePage.verifyHomePage();
    await homePage.clickSignupLogin();
    await loginPage.enterSignupDetails(registerUser.name, email);
    await signupPage.fillAccountInformation(registerUser);
    await accountPage.clickCreateAccountButton();
    await accountPage.verifyAccountCreated();
    await accountPage.clickContinueButton();
    await accountPage.clickDeleteAccountButton();
    await accountPage.verifyAccountDeleted();
});