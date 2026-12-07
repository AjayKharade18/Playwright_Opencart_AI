import { Page, Locator } from '@playwright/test';
import { LogoutPage } from './LogoutPage';

export class MyAccountPage {
    private readonly page: Page;

    // Locators
    private readonly headingMyAccount: Locator;
    private readonly lnkLogoutRightColumn: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with accessible roles and verified selectors
        this.headingMyAccount = page.locator('#content').getByRole('heading', { name: 'My Account', exact: true });
        this.lnkLogoutRightColumn = page.locator('#column-right').getByRole('link', { name: 'Logout' });
    }

    /**
     * Verifies that the My Account page is displayed after authentication
     * @returns Promise<boolean> - true if the My Account heading is visible
     */
    async isMyAccountPageExists(): Promise<boolean> {
        try {
            await this.headingMyAccount.waitFor({ state: 'visible' });
            return await this.headingMyAccount.isVisible();
        } catch (error) {
            console.log(`Error checking My Account page: ${error}`);
            return false;
        }
    }

    /**
     * Verifies whether the authenticated Logout link is visible in the account menu
     * @returns Promise<boolean> - true if the Logout link is visible
     */
    async isLogoutLinkVisible(): Promise<boolean> {
        try {
            return await this.lnkLogoutRightColumn.isVisible();
        } catch (error) {
            console.log(`Error checking Logout link visibility: ${error}`);
            return false;
        }
    }

    /**
     * Clicks the Logout link in the right-hand account menu
     * @returns Promise<LogoutPage> - Instance of LogoutPage
     */
    async clickLogout(): Promise<LogoutPage> {
        try {
            await this.lnkLogoutRightColumn.click();
            return new LogoutPage(this.page);
        } catch (error) {
            console.log(`Error clicking Logout: ${error}`);
            throw error;
        }
    }
}
