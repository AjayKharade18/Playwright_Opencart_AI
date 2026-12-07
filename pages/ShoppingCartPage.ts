import { Page, Locator } from '@playwright/test';

export class ShoppingCartPage {
    private readonly page: Page;

    // Locators
    private readonly headingShoppingCart: Locator;
    private readonly cartTableHeaders: Locator;
    private readonly cartTableRows: Locator;
    private readonly rowGrandTotal: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with verified shopping cart selectors (supports OpenCart 3 & 4)
        this.headingShoppingCart = page.locator('#content h1');
        this.cartTableHeaders = page.locator('#shopping-cart thead td, #shopping-cart thead th, #content form table thead td, #content form table thead th');
        this.cartTableRows = page.locator('#shopping-cart tbody tr, #content form table tbody tr');
        this.rowGrandTotal = page
            .locator('#checkout-total tr, #content .col-sm-4 table tr', {
                has: page.locator('strong', { hasText: /^Total:?$/ }),
            })
            .locator('td')
            .last();
    }

    /**
     * Resolves the zero-based column index for a cart table header name
     * @param headerName - Column header text (e.g. "Unit Price", "Total")
     * @param fallbackOffsetFromEnd - Offset from the end of the row when headers are unavailable
     * @returns Promise<number> - Zero-based column index
     */
    private async getColumnIndex(headerName: string, fallbackOffsetFromEnd: number): Promise<number> {
        const headers = (await this.cartTableHeaders.allTextContents()).map((h) => h.trim().toLowerCase());
        const idx = headers.findIndex((h) => h === headerName.toLowerCase());
        if (idx !== -1) {
            return idx;
        }
        const cellCount = await this.cartTableRows.first().locator('td').count();
        return Math.max(0, cellCount - fallbackOffsetFromEnd);
    }

    /**
     * Returns the table row locator matching a specific product name
     * @param productName - Exact product name in the cart table
     * @returns Locator - Matching cart table row
     */
    private getProductRow(productName: string): Locator {
        return this.cartTableRows.filter({
            has: this.page.getByRole('link', { name: productName, exact: true }),
        }).first();
    }

    /**
     * Verifies that the Shopping Cart page is displayed
     * @returns Promise<boolean> - true if the Shopping Cart heading is visible
     */
    async isShoppingCartPageExists(): Promise<boolean> {
        try {
            await this.headingShoppingCart.waitFor({ state: 'visible' });
            const heading = (await this.headingShoppingCart.textContent()) ?? '';
            return heading.includes('Shopping Cart');
        } catch (error) {
            console.log(`Error checking Shopping Cart page: ${error}`);
            return false;
        }
    }

    /**
     * Verifies that the specified product is present in the Shopping Cart
     * @param productName - Exact product name to verify
     * @returns Promise<boolean> - true if the product row is visible
     */
    async isProductPresent(productName: string): Promise<boolean> {
        try {
            const productRow = this.getProductRow(productName);
            await productRow.waitFor({ state: 'visible' });
            return await productRow.isVisible();
        } catch (error) {
            console.log(`Error checking product "${productName}" in cart: ${error}`);
            return false;
        }
    }

    /**
     * Returns the quantity value displayed for the specified product in the cart
     * @param productName - Exact product name in the cart
     * @returns Promise<string> - Quantity input value
     */
    async getProductQuantity(productName: string): Promise<string> {
        try {
            const qtyInput = this.getProductRow(productName).locator('input[name^="quantity"]');
            await qtyInput.waitFor({ state: 'visible' });
            return (await qtyInput.inputValue()).trim();
        } catch (error) {
            console.log(`Error getting quantity for "${productName}": ${error}`);
            throw error;
        }
    }

    /**
     * Reads trimmed cell text for a product row by column header name
     * @param productName - Exact product name in the cart
     * @param headerName - Column header text (e.g. "Unit Price", "Total")
     * @param fallbackOffsetFromEnd - Offset from the end of the row when headers are unavailable
     * @returns Promise<string> - Cell text content
     */
    private async getProductCellText(
        productName: string,
        headerName: string,
        fallbackOffsetFromEnd: number
    ): Promise<string> {
        const colIndex = await this.getColumnIndex(headerName, fallbackOffsetFromEnd);
        const cell = this.getProductRow(productName).locator('td').nth(colIndex);
        await cell.waitFor({ state: 'visible' });
        return (await cell.textContent())?.trim() ?? '';
    }

    /**
     * Returns the unit price displayed for the specified product in the cart
     * @param productName - Exact product name in the cart
     * @returns Promise<string> - Unit price string (e.g. "$602.00")
     */
    async getProductUnitPrice(productName: string): Promise<string> {
        try {
            return await this.getProductCellText(productName, 'Unit Price', 2);
        } catch (error) {
            console.log(`Error getting unit price for "${productName}": ${error}`);
            throw error;
        }
    }

    /**
     * Returns the line total price displayed for the specified product in the cart
     * @param productName - Exact product name in the cart
     * @returns Promise<string> - Line total string (e.g. "$602.00")
     */
    async getProductTotalPrice(productName: string): Promise<string> {
        try {
            return await this.getProductCellText(productName, 'Total', 1);
        } catch (error) {
            console.log(`Error getting line total for "${productName}": ${error}`);
            throw error;
        }
    }

    /**
     * Returns the applicable cart Total from the checkout summary footer
     * @returns Promise<string> - Grand total string (e.g. "$602.00")
     */
    async getCartTotal(): Promise<string> {
        try {
            await this.rowGrandTotal.waitFor({ state: 'visible' });
            return (await this.rowGrandTotal.textContent())?.trim() ?? '';
        } catch (error) {
            console.log(`Error getting cart total: ${error}`);
            throw error;
        }
    }
}
