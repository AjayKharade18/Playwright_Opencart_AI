/**
 * Test Case: Add Product to Cart Flow
 *
 * Tags: @master @sanity @regression
 *
 * Steps:
 * 1) Open the application and search for a known product
 * 2) Open the product details page and verify details
 * 3) Set quantity and click Add to Cart
 * 4) Verify confirmation message
 * 5) Open the Shopping Cart and verify product and quantity
 */

import { test, expect } from '../../fixtures/pageFixtures';
import { Helper } from '../../utils/helper';

test('Add product to cart test @master @sanity @regression @web', async ({
    homePage,
    searchResultsPage,
    productPage,
    shoppingCartPage,
}) => {
    const { productName, productQuantity } = Helper.getProductDetails();

    await test.step('1) Search for product and open product details page', async () => {
        expect(await homePage.isHomePageExists()).toBeTruthy();
        await homePage.searchProduct(productName);
        expect(await searchResultsPage.isSearchResultsPageExists()).toBeTruthy();
        await searchResultsPage.selectProduct(productName);
        expect(await productPage.isProductPageExists()).toBeTruthy();
        expect(await productPage.getProductName()).toBe(productName);
    });

    await test.step('2) Set quantity, add to cart, and verify confirmation', async () => {
        await productPage.setQuantity(productQuantity);
        await productPage.clickAddToCart();
        expect(await productPage.isConfirmationMessageVisible()).toBeTruthy();
        const confirmationText = await productPage.getConfirmationMessage();
        expect(confirmationText).toContain('Success: You have added');
    });

    await test.step('3) Open shopping cart and verify product and quantity', async () => {
        await productPage.openShoppingCart();
        expect(await shoppingCartPage.isShoppingCartPageExists()).toBeTruthy();
        expect(await shoppingCartPage.isProductPresent(productName)).toBeTruthy();
        expect(await shoppingCartPage.getProductQuantity(productName)).toBe(productQuantity);
    });

    console.log(`✅ Add to cart verified for "${productName}" (qty: ${productQuantity})!`);
});
