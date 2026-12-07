import { Page, Locator } from '@playwright/test';

export class LoginPage {
    private readonly page: Page;

    // Locators
    private readonly headingReturningCustomer: Locator;
    private readonly txtEmailAddress: Locator;
    private readonly txtPassword: Locator;
    private readonly btnLogin: Locator;
    private readonly alertWarning: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with accessible roles and verified selectors (supports OpenCart 3 & 4)
        this.headingReturningCustomer = page.getByRole('heading', { name: 'Returning Customer' });
        this.txtEmailAddress = page.locator('#input-email');
        this.txtPassword = page.locator('#input-password');
        this.btnLogin = page.locator('#form-login, #content form').getByRole('button', { name: 'Login' }).first();
        this.alertWarning = page.locator('#alert .alert-danger, #account-login .alert-danger, .alert-danger').first();
    }

    /**
     * Verifies the Login page is displayed
     * @returns Promise<boolean> - true if Returning Customer heading is visible
     */
    async isLoginPageExists(): Promise<boolean> {
        try {
            await this.headingReturningCustomer.waitFor({ state: 'visible' });
            return await this.headingReturningCustomer.isVisible();
        } catch (error) {
            console.log(`Error checking Login page: ${error}`);
            return false;
        }
    }

    /**
     * Fills email and password and submits the login form
     * @param email - Customer email address
     * @param password - Customer password
     */
    async login(email: string, password: string): Promise<void> {
        try {
            await this.txtEmailAddress.fill(email);
            await this.txtPassword.fill(password);
            await this.btnLogin.click();
        } catch (error) {
            console.log(`Error during login: ${error}`);
            throw error;
        }
    }

    /**
     * Returns the login warning/error alert text when authentication fails
     * @returns Promise<string> - Alert error message text
     */
    async getLoginErrorMessage(): Promise<string> {
        try {
            await this.alertWarning.waitFor({ state: 'visible' });
            return (await this.alertWarning.textContent())?.trim() ?? '';
        } catch (error) {
            console.log(`Error reading login error message: ${error}`);
            return '';
        }
    }
}
