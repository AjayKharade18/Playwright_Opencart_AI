/**
 * Test Case: Product Search Flow
 *
 * Tags: @master @sanity @regression
 *
 * Steps:
 * 1) Open the application
 * 2) Enter a known product name in the main search box and submit
 * 3) Verify Search Results page is displayed with the expected product
 */

import { test, expect } from '../../fixtures/pageFixtures';
import { Helper } from '../../utils/helper';

test('Product search test @master @sanity @regression @web', async ({
    homePage,
    searchResultsPage,
}) => {
    const { productName } = Helper.getProductDetails();

    await test.step('1) Search for a known product from Home page', async () => {
        expect(await homePage.isHomePageExists()).toBeTruthy();
        await homePage.searchProduct(productName);
    });

    await test.step('2) Verify search results page displays the expected product', async () => {
        expect(await searchResultsPage.isSearchResultsPageExists()).toBeTruthy();
        expect(await searchResultsPage.isProductExist(productName)).toBeTruthy();
    });

    console.log(`✅ Product search succeeded for "${productName}"!`);
});
