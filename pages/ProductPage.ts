import { Page, Locator } from '@playwright/test';
import { ShoppingCartPage } from './ShoppingCartPage';

export class ProductPage {
    private readonly page: Page;

    // Locators
    private readonly headingProduct: Locator;
    private readonly lblPrice: Locator;
    private readonly txtQuantity: Locator;
    private readonly btnAddToCart: Locator;
    private readonly alertConfirmation: Locator;
    private readonly lnkShoppingCart: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with verified product details selectors (supports OpenCart 3 & 4)
        this.headingProduct = page.locator('#content h1');
        this.lblPrice = page.locator('#content .price-new, #content ul.list-unstyled h2').first();
        this.txtQuantity = page.locator('#input-quantity');
        this.btnAddToCart = page.locator('#button-cart');
        this.alertConfirmation = page.locator('#alert .alert-success, #product-product .alert-success, .alert-success').first();
        this.lnkShoppingCart = page.locator('#top a[href*="route=checkout/cart"]');
    }

    /**
     * Verifies that the Product Details page is displayed
     * @returns Promise<boolean> - true if Add to Cart button and heading are visible
     */
    async isProductPageExists(): Promise<boolean> {
        try {
            await this.btnAddToCart.waitFor({ state: 'visible' });
            return await this.headingProduct.isVisible();
        } catch (error) {
            console.log(`Error checking Product page: ${error}`);
            return false;
        }
    }

    /**
     * Returns the displayed product title
     * @returns Promise<string> - Product name text
     */
    async getProductName(): Promise<string> {
        try {
            await this.headingProduct.waitFor({ state: 'visible' });
            return (await this.headingProduct.textContent())?.trim() ?? '';
        } catch (error) {
            console.log(`Error getting product name: ${error}`);
            throw error;
        }
    }

    /**
     * Returns the displayed product unit price
     * @returns Promise<string> - Product price string (e.g. "$602.00")
     */
    async getProductPrice(): Promise<string> {
        try {
            await this.lblPrice.waitFor({ state: 'visible' });
            return (await this.lblPrice.textContent())?.trim() ?? '';
        } catch (error) {
            console.log(`Error getting product price: ${error}`);
            throw error;
        }
    }

    /**
     * Sets the desired product quantity
     * @param quantity - Quantity string (e.g. "1")
     */
    async setQuantity(quantity: string): Promise<void> {
        try {
            await this.txtQuantity.fill(quantity);
        } catch (error) {
            console.log(`Error setting quantity "${quantity}": ${error}`);
            throw error;
        }
    }

    /**
     * Clicks the Add to Cart button
     */
    async clickAddToCart(): Promise<void> {
        try {
            await this.btnAddToCart.click();
        } catch (error) {
            console.log(`Error clicking Add to Cart: ${error}`);
            throw error;
        }
    }

    /**
     * Verifies that the product-added success alert is displayed
     * @returns Promise<boolean> - true if success alert is visible
     */
    async isConfirmationMessageVisible(): Promise<boolean> {
        try {
            await this.alertConfirmation.waitFor({ state: 'visible' });
            return await this.alertConfirmation.isVisible();
        } catch (error) {
            console.log(`Error checking Add to Cart confirmation message: ${error}`);
            return false;
        }
    }

    /**
     * Returns the product-added confirmation alert text
     * @returns Promise<string> - Alert message text
     */
    async getConfirmationMessage(): Promise<string> {
        try {
            await this.alertConfirmation.waitFor({ state: 'visible' });
            return (await this.alertConfirmation.textContent())?.trim() ?? '';
        } catch (error) {
            console.log(`Error reading Add to Cart confirmation message: ${error}`);
            throw error;
        }
    }

    /**
     * Navigates to the Shopping Cart page via the top navigation link
     * @returns Promise<ShoppingCartPage> - Instance of ShoppingCartPage
     */
    async openShoppingCart(): Promise<ShoppingCartPage> {
        try {
            await this.lnkShoppingCart.click();
            return new ShoppingCartPage(this.page);
        } catch (error) {
            console.log(`Error opening Shopping Cart: ${error}`);
            throw error;
        }
    }
}
