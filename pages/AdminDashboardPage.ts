import { Page, Locator } from '@playwright/test';
import { AdminCustomersPage } from './AdminCustomersPage';

export class AdminDashboardPage {
    private readonly page: Page;

    // Locators
    private readonly headingDashboard: Locator;
    private readonly menuCustomers: Locator;
    private readonly lnkCustomersSubmenu: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators verified via Playwright-CLI
        this.headingDashboard = page.getByRole('heading', { name: 'Dashboard' });
        this.menuCustomers = page.locator('a[href="#collapse-6"]');
        this.lnkCustomersSubmenu = page.locator('#collapse-6 a[href*="route=customer/customer"]').first();
    }

    /**
     * Waits until the Admin Dashboard heading is visible
     */
    async waitForDashboard(): Promise<void> {
        await this.headingDashboard.waitFor({ state: 'visible' });
    }

    /**
     * Verifies the Admin Dashboard page is displayed
     * @returns Promise<boolean> - true if Dashboard heading is visible
     */
    async isDashboardPageExists(): Promise<boolean> {
        try {
            return await this.headingDashboard.isVisible();
        } catch (error) {
            console.log(`Error checking Admin Dashboard page: ${error}`);
            return false;
        }
    }

    /**
     * Opens Customers -> Customers from the Admin sidebar navigation
     * @returns Promise<AdminCustomersPage> - Instance of AdminCustomersPage
     */
    async navigateToCustomers(): Promise<AdminCustomersPage> {
        try {
            if (!(await this.lnkCustomersSubmenu.isVisible())) {
                await this.menuCustomers.click();
            }
            await this.lnkCustomersSubmenu.waitFor({ state: 'visible' });
            await this.lnkCustomersSubmenu.click();
            const customersPage = new AdminCustomersPage(this.page);
            await customersPage.waitForCustomersPage();
            return customersPage;
        } catch (error) {
            console.log(`Error navigating to Admin Customers page: ${error}`);
            throw error;
        }
    }
}
