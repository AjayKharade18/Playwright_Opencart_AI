import { Page, Locator } from '@playwright/test';
import { HomePage } from './HomePage';

export class LogoutPage {
    private readonly page: Page;

    // Locators
    private readonly headingAccountLogout: Locator;
    private readonly btnContinue: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with accessible roles and verified selectors
        this.headingAccountLogout = page.getByRole('heading', { name: 'Account Logout' });
        this.btnContinue = page.locator('#content').getByRole('link', { name: 'Continue' });
    }

    /**
     * Verifies that the Account Logout confirmation page is displayed
     * @returns Promise<boolean> - true if Account Logout heading is visible
     */
    async isLogoutPageExists(): Promise<boolean> {
        try {
            await this.headingAccountLogout.waitFor({ state: 'visible' });
            return await this.headingAccountLogout.isVisible();
        } catch (error) {
            console.log(`Error checking Logout page: ${error}`);
            return false;
        }
    }

    /**
     * Clicks the Continue link on the Account Logout page to return Home
     * @returns Promise<HomePage> - Instance of HomePage
     */
    async clickContinue(): Promise<HomePage> {
        try {
            await this.btnContinue.click();
            return new HomePage(this.page);
        } catch (error) {
            console.log(`Error clicking Continue on Logout page: ${error}`);
            throw error;
        }
    }
}
