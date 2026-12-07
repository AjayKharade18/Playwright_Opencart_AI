/**
 * Test Case: User Registration Flow
 *
 * Tags: @master @sanity @regression
 *
 * Steps:
 * 1) Open the application and navigate to My Account -> Register
 * 2) Verify the Registration page is displayed
 * 3) Generate unique customer data, accept Privacy Policy, and submit
 * 4) Verify account-created confirmation message
 * 5) Verify the new account reaches the My Account navigation
 */

import { test, expect } from '../../fixtures/pageFixtures';
import { RandomDataUtil } from '../../utils/dataGenerator';

test('User registration test @master @sanity @regression @web', async ({
    homePage,
    registrationPage,
    myAccountPage,
}) => {
    const userData = {
        firstName: RandomDataUtil.getFirstName(),
        lastName: RandomDataUtil.getLastName(),
        email: RandomDataUtil.getEmail(),
        password: RandomDataUtil.getPassword(10),
    };

    await test.step('1) Navigate to My Account -> Register', async () => {
        expect(await homePage.isHomePageExists()).toBeTruthy();
        await homePage.clickMyAccount();
        await homePage.clickRegister();
        expect(await registrationPage.isRegistrationPageExists()).toBeTruthy();
    });

    await test.step('2) Fill registration details, accept Privacy Policy, and submit', async () => {
        await registrationPage.completeRegistration(userData);
    });

    await test.step('3) Verify registration confirmation and account navigation', async () => {
        const confirmationMsg = await registrationPage.getConfirmationMessage();
        expect(confirmationMsg).toBe('Your Account Has Been Created!');
        await registrationPage.clickContinueToMyAccount();
        expect(await myAccountPage.isMyAccountPageExists()).toBeTruthy();
        expect(await myAccountPage.isLogoutLinkVisible()).toBeTruthy();
    });

    console.log(`✅ User registration succeeded for ${userData.email}!`);
});
