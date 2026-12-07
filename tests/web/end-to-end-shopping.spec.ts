/**
 * Test Case: End-to-End Shopping Flow
 *
 * Tags: @master @end-to-end @regression
 *
 * Steps:
 * 1) Open the application
 * 2) Register a new customer using dynamically generated unique data and verify registration
 * 3) Log out from the newly created account
 * 4) Log in again using the newly created credentials and verify authentication
 * 5) Search for a known product and open its product details page
 * 6) Add the product to the shopping cart
 * 7) Open the shopping cart and verify product, quantity, unit price, and cart total
 * 8) Verify that the complete journey finishes without runtime page errors
 */

import { test, expect } from '../../fixtures/pageFixtures';
import { RandomDataUtil } from '../../utils/dataGenerator';
import { Helper } from '../../utils/helper';

test('End-to-end shopping flow test @master @end-to-end @regression', async ({
    page,
    homePage,
    registrationPage,
    myAccountPage,
    logoutPage,
    loginPage,
    searchResultsPage,
    productPage,
    shoppingCartPage,
}) => {
    const pageErrors: string[] = [];
    page.on('pageerror', (error) => {
        pageErrors.push(error.message);
    });

    const userData = {
        firstName: RandomDataUtil.getFirstName(),
        lastName: RandomDataUtil.getLastName(),
        email: RandomDataUtil.getEmail(),
        password: RandomDataUtil.getPassword(10),
    };
    const { productName, productQuantity, totalPrice } = Helper.getProductDetails();
    let productPagePrice = '';

    await test.step('1) Open application and navigate to customer registration', async () => {
        expect(await homePage.isHomePageExists()).toBeTruthy();
        await homePage.clickMyAccount();
        await homePage.clickRegister();
        expect(await registrationPage.isRegistrationPageExists()).toBeTruthy();
    });

    await test.step('2) Register a new customer with unique data and verify confirmation', async () => {
        await registrationPage.completeRegistration(userData);
        const confirmationMessage = await registrationPage.getConfirmationMessage();
        expect(confirmationMessage).toBe('Your Account Has Been Created!');
        await registrationPage.clickContinueToMyAccount();
        expect(await myAccountPage.isMyAccountPageExists()).toBeTruthy();
    });

    await test.step('3) Log out and return to the store home page', async () => {
        await myAccountPage.clickLogout();
        expect(await logoutPage.isLogoutPageExists()).toBeTruthy();
        await logoutPage.clickContinue();
        expect(await homePage.isHomePageExists()).toBeTruthy();
    });

    await test.step('4) Log in again with the newly created credentials', async () => {
        await homePage.clickMyAccount();
        await homePage.clickLogin();
        expect(await loginPage.isLoginPageExists()).toBeTruthy();
        await loginPage.login(userData.email, userData.password);
        expect(await myAccountPage.isMyAccountPageExists()).toBeTruthy();
    });

    await test.step('5) Search for the product and open its details page', async () => {
        await homePage.searchProduct(productName);
        expect(await searchResultsPage.isSearchResultsPageExists()).toBeTruthy();
        expect(await searchResultsPage.isProductExist(productName)).toBeTruthy();
        await searchResultsPage.selectProduct(productName);
        expect(await productPage.isProductPageExists()).toBeTruthy();
        expect(await productPage.getProductName()).toBe(productName);
        productPagePrice = await productPage.getProductPrice();
        expect(productPagePrice).toBe(totalPrice);
    });

    await test.step('6) Set quantity and add the product to the shopping cart', async () => {
        await productPage.setQuantity(productQuantity);
        await productPage.clickAddToCart();
        expect(await productPage.isConfirmationMessageVisible()).toBeTruthy();
    });

    await test.step('7) Open the shopping cart and validate product, quantity, price, and total', async () => {
        await productPage.openShoppingCart();
        expect(await shoppingCartPage.isShoppingCartPageExists()).toBeTruthy();
        expect(await shoppingCartPage.isProductPresent(productName)).toBeTruthy();

        const cartQuantity = await shoppingCartPage.getProductQuantity(productName);
        expect(cartQuantity).toBe(productQuantity);

        const cartUnitPrice = await shoppingCartPage.getProductUnitPrice(productName);
        expect(cartUnitPrice).toBe(productPagePrice);

        const cartLineTotal = await shoppingCartPage.getProductTotalPrice(productName);
        const expectedLineTotal = Helper.convertPriceToNumber(cartUnitPrice) * Number(productQuantity);
        expect(Helper.convertPriceToNumber(cartLineTotal)).toBe(expectedLineTotal);

        const cartGrandTotal = await shoppingCartPage.getCartTotal();
        expect(cartGrandTotal).toBe(totalPrice);
    });

    await test.step('8) Verify complete customer journey finished without errors', async () => {
        expect(pageErrors).toEqual([]);
    });

    console.log(`✅ End-to-end shopping flow completed successfully for ${userData.email}!`);
});
