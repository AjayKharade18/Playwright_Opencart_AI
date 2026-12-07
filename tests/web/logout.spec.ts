/**
 * Test Case: Customer Logout Flow
 *
 * Tags: @master @regression
 *
 * Steps:
 * 1) Log in using valid customer credentials
 * 2) Click Logout from My Account
 * 3) Verify Account Logout confirmation page is displayed
 * 4) Click Continue and verify redirect to Home without authenticated options
 */

import { test, expect } from '../../fixtures/pageFixtures';
import { Helper } from '../../utils/helper';

test('Customer logout test @master @regression @web', async ({
    homePage,
    loginPage,
    myAccountPage,
    logoutPage,
}) => {
    const { email, password } = Helper.getLoginDetails();

    await test.step('1) Log in with valid customer credentials', async () => {
        await homePage.clickMyAccount();
        await homePage.clickLogin();
        await loginPage.login(email, password);
        expect(await myAccountPage.isMyAccountPageExists()).toBeTruthy();
    });

    await test.step('2) Click Logout and verify logout confirmation page', async () => {
        await myAccountPage.clickLogout();
        expect(await logoutPage.isLogoutPageExists()).toBeTruthy();
    });

    await test.step('3) Click Continue and verify authenticated options are unavailable', async () => {
        await logoutPage.clickContinue();
        expect(await homePage.isHomePageExists()).toBeTruthy();
        await homePage.clickMyAccount();
        expect(await homePage.isUnauthenticatedMenuVisible()).toBeTruthy();
    });

    console.log('✅ Customer logout completed successfully!');
});
