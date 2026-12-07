import { Page, Locator } from '@playwright/test';
import { RegistrationPage } from './RegistrationPage';
import { LoginPage } from './LoginPage';
import { SearchResultsPage } from './SearchResultsPage';
import { ShoppingCartPage } from './ShoppingCartPage';

export class HomePage {
    private readonly page: Page;

    // Locators
    private readonly btnMyAccount: Locator;
    private readonly lnkRegister: Locator;
    private readonly lnkLogin: Locator;
    private readonly lnkLogout: Locator;
    private readonly lnkShoppingCart: Locator;
    private readonly txtSearchbox: Locator;
    private readonly btnSearch: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with accessible roles and verified selectors (supports OpenCart 3 & 4)
        this.btnMyAccount = page
            .locator('#top')
            .getByRole('button', { name: 'My Account' })
            .or(page.locator('#top a[title="My Account"]'));
        this.lnkRegister = page.locator('#top').getByRole('link', { name: 'Register' });
        this.lnkLogin = page.locator('#top').getByRole('link', { name: 'Login' });
        this.lnkLogout = page.locator('#top').getByRole('link', { name: 'Logout' });
        this.lnkShoppingCart = page.locator('#top a[href*="route=checkout/cart"]');
        this.txtSearchbox = page.getByPlaceholder('Search');
        this.btnSearch = page.locator('header form button[type="submit"], #search button').first();
    }

    /**
     * Checks if the Home page is displayed
     * @returns Promise<boolean> - true if the Home page title matches
     */
    async isHomePageExists(): Promise<boolean> {
        try {
            const title = await this.page.title();
            return title.includes('Your Store');
        } catch (error) {
            console.log(`Error checking Home page: ${error}`);
            return false;
        }
    }

    /**
     * Clicks the My Account dropdown in the top navigation bar
     */
    async clickMyAccount(): Promise<void> {
        try {
            await this.btnMyAccount.click();
        } catch (error) {
            console.log(`Error clicking My Account: ${error}`);
            throw error;
        }
    }

    /**
     * Clicks the Register link from the My Account dropdown
     * @returns Promise<RegistrationPage> - Instance of RegistrationPage
     */
    async clickRegister(): Promise<RegistrationPage> {
        try {
            await this.lnkRegister.click();
            return new RegistrationPage(this.page);
        } catch (error) {
            console.log(`Error clicking Register: ${error}`);
            throw error;
        }
    }

    /**
     * Clicks the Login link from the My Account dropdown
     * @returns Promise<LoginPage> - Instance of LoginPage
     */
    async clickLogin(): Promise<LoginPage> {
        try {
            await this.lnkLogin.click();
            return new LoginPage(this.page);
        } catch (error) {
            console.log(`Error clicking Login: ${error}`);
            throw error;
        }
    }

    /**
     * Enters a product name in the search field and submits the search
     * @param productName - Product name or keyword to search
     * @returns Promise<SearchResultsPage> - Instance of SearchResultsPage
     */
    async searchProduct(productName: string): Promise<SearchResultsPage> {
        try {
            await this.txtSearchbox.fill(productName);
            await this.btnSearch.click();
            return new SearchResultsPage(this.page);
        } catch (error) {
            console.log(`Error searching for product "${productName}": ${error}`);
            throw error;
        }
    }

    /**
     * Navigates to the Shopping Cart page via the top navigation bar link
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

    /**
     * Checks whether unauthenticated account options (Login) are visible in the My Account dropdown
     * @returns Promise<boolean> - true when Login is visible and Logout is not visible
     */
    async isUnauthenticatedMenuVisible(): Promise<boolean> {
        try {
            const loginVisible = await this.lnkLogin.isVisible();
            const logoutVisible = await this.lnkLogout.isVisible();
            return loginVisible && !logoutVisible;
        } catch (error) {
            console.log(`Error checking My Account menu state: ${error}`);
            return false;
        }
    }
}
