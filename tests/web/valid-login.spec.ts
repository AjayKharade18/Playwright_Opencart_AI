/**
 * Test Case: Valid Login Flow
 *
 * Tags: @master @sanity @regression
 *
 * Steps:
 * 1) Open the application and navigate to My Account -> Login
 * 2) Verify Login page is displayed
 * 3) Submit valid customer credentials from configured test data
 * 4) Verify authentication and My Account dashboard navigation
 */

import { test, expect } from '../../fixtures/pageFixtures';
import { Helper } from '../../utils/helper';

test('Valid customer login test @master @sanity @regression @web', async ({
    homePage,
    loginPage,
    myAccountPage,
}) => {
    const { email, password } = Helper.getLoginDetails();

    await test.step('1) Navigate to My Account -> Login', async () => {
        expect(await homePage.isHomePageExists()).toBeTruthy();
        await homePage.clickMyAccount();
        await homePage.clickLogin();
        expect(await loginPage.isLoginPageExists()).toBeTruthy();
    });

    await test.step('2) Submit valid credentials and verify authentication', async () => {
        await loginPage.login(email, password);
        expect(await myAccountPage.isMyAccountPageExists()).toBeTruthy();
        expect(await myAccountPage.isLogoutLinkVisible()).toBeTruthy();
    });

    console.log('✅ Valid customer login succeeded!');
});
