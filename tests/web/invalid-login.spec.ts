/**
 * Test Case: Invalid Login Flow
 *
 * Tags: @master @regression
 *
 * Steps:
 * 1) Open the application and navigate to My Account -> Login
 * 2) Verify Login page is displayed
 * 3) Submit invalid credentials and verify warning message
 * 4) Verify customer remains unauthenticated on the Login page
 */

import { test, expect } from '../../fixtures/pageFixtures';
import { RandomDataUtil } from '../../utils/dataGenerator';

test('Invalid customer login test @master @regression @web', async ({
    homePage,
    loginPage,
}) => {
    const invalidEmail = RandomDataUtil.getEmail();
    const invalidPassword = RandomDataUtil.getPassword(10);

    await test.step('1) Navigate to My Account -> Login', async () => {
        expect(await homePage.isHomePageExists()).toBeTruthy();
        await homePage.clickMyAccount();
        await homePage.clickLogin();
        expect(await loginPage.isLoginPageExists()).toBeTruthy();
    });

    await test.step('2) Submit invalid credentials and verify warning message', async () => {
        await loginPage.login(invalidEmail, invalidPassword);
        const warningMessage = await loginPage.getLoginErrorMessage();
        expect(warningMessage).toContain('Warning: No match for E-Mail Address and/or Password.');
        expect(await loginPage.isLoginPageExists()).toBeTruthy();
    });

    console.log('✅ Invalid login rejected with expected warning!');
});
