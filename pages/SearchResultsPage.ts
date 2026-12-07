import { Page, Locator } from '@playwright/test';
import { ProductPage } from './ProductPage';

export class SearchResultsPage {
    private readonly page: Page;

    // Locators
    private readonly headingSearch: Locator;
    private readonly productList: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with verified search results selectors (supports OpenCart 3 & 4)
        this.headingSearch = page.locator('#content h1');
        this.productList = page.locator('#product-list, #content .product-thumb');
    }

    /**
     * Verifies that the Search Results page is displayed
     * @returns Promise<boolean> - true if the Search heading is visible
     */
    async isSearchResultsPageExists(): Promise<boolean> {
        try {
            await this.headingSearch.waitFor({ state: 'visible' });
            const heading = (await this.headingSearch.textContent()) ?? '';
            return heading.includes('Search');
        } catch (error) {
            console.log(`Error checking Search Results page: ${error}`);
            return false;
        }
    }

    /**
     * Checks whether a product with the exact name appears in the search results
     * @param productName - Exact product title to locate
     * @returns Promise<boolean> - true if product link is visible in search results
     */
    async isProductExist(productName: string): Promise<boolean> {
        try {
            const productLink = this.productList.getByRole('link', { name: productName, exact: true }).first();
            await productLink.waitFor({ state: 'visible' });
            return await productLink.isVisible();
        } catch (error) {
            console.log(`Error checking product "${productName}" in search results: ${error}`);
            return false;
        }
    }

    /**
     * Selects a product from the search results to open its product details page
     * @param productName - Exact product title to click
     * @returns Promise<ProductPage> - Instance of ProductPage
     */
    async selectProduct(productName: string): Promise<ProductPage> {
        try {
            const productLink = this.productList.locator('h4 a').filter({ hasText: new RegExp(`^${productName}$`) }).first();
            await productLink.click();
            return new ProductPage(this.page);
        } catch (error) {
            console.log(`Error selecting product "${productName}": ${error}`);
            throw error;
        }
    }
}
