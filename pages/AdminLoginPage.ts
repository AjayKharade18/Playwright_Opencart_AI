import { Page, Locator } from '@playwright/test';
import { AdminDashboardPage } from './AdminDashboardPage';

export class AdminLoginPage {
    private readonly page: Page;

    // Locators
    private readonly txtUsername: Locator;
    private readonly txtPassword: Locator;
    private readonly btnLogin: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with accessible roles verified via Playwright-CLI
        this.txtUsername = page.getByRole('textbox', { name: 'Username' });
        this.txtPassword = page.getByRole('textbox', { name: 'Password' });
        this.btnLogin = page.getByRole('button', { name: 'Login' });
    }

    /**
     * Navigates directly to the OpenCart Admin Portal URL
     * @param adminUrl - Configured OpenCart Admin Portal URL
     */
    async navigateToAdmin(adminUrl: string): Promise<void> {
        await this.page.goto(adminUrl);
    }

    /**
     * Verifies the Admin Login page is displayed
     * @returns Promise<boolean> - true if Username and Login button are visible
     */
    async isAdminLoginPageExists(): Promise<boolean> {
        try {
            return (await this.txtUsername.isVisible()) && (await this.btnLogin.isVisible());
        } catch (error) {
            console.log(`Error checking Admin Login page: ${error}`);
            return false;
        }
    }

    /**
     * Logs in to the OpenCart Admin Portal
     * @param username - Admin username
     * @param password - Admin password
     * @returns Promise<AdminDashboardPage> - Instance of AdminDashboardPage
     */
    async login(username: string, password: string): Promise<AdminDashboardPage> {
        try {
            await this.txtUsername.fill(username);
            await this.txtPassword.fill(password);
            await this.btnLogin.click();
            const dashboardPage = new AdminDashboardPage(this.page);
            await dashboardPage.waitForDashboard();
            return dashboardPage;
        } catch (error) {
            console.log(`Error logging into Admin Portal: ${error}`);
            throw error;
        }
    }
}
