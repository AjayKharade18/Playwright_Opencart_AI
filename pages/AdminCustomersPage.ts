import { Page, Locator } from '@playwright/test';

export interface AdminCustomerDetails {
    firstName: string;
    lastName: string;
    email: string;
    isEnabled: boolean;
}

export class AdminCustomersPage {
    private readonly page: Page;

    // Locators
    private readonly headingCustomers: Locator;
    private readonly txtFilterEmail: Locator;
    private readonly btnFilter: Locator;
    private readonly customerRows: Locator;
    private readonly txtFirstName: Locator;
    private readonly txtLastName: Locator;
    private readonly txtEmail: Locator;
    private readonly chkStatus: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators verified via Playwright-CLI
        this.headingCustomers = page.getByRole('heading', { name: 'Customers' });
        this.txtFilterEmail = page.getByRole('textbox', { name: 'E-Mail' });
        this.btnFilter = page.getByRole('button', { name: 'Filter' });
        this.customerRows = page.locator('#customer table tbody tr');
        this.txtFirstName = page.getByRole('textbox', { name: '* First Name' });
        this.txtLastName = page.getByRole('textbox', { name: '* Last Name' });
        this.txtEmail = page.getByRole('textbox', { name: '* E-Mail' });
        this.chkStatus = page.locator('input[name="status"][type="checkbox"]');
    }

    /**
     * Waits until the Customers page heading and email filter are visible
     */
    async waitForCustomersPage(): Promise<void> {
        await this.headingCustomers.waitFor({ state: 'visible' });
        await this.txtFilterEmail.waitFor({ state: 'visible' });
    }

    /**
     * Verifies the Customers page is displayed
     * @returns Promise<boolean> - true if Customers heading is visible
     */
    async isCustomersPageExists(): Promise<boolean> {
        try {
            return await this.headingCustomers.isVisible();
        } catch (error) {
            console.log(`Error checking Admin Customers page: ${error}`);
            return false;
        }
    }

    /**
     * Filters the customer list by email address
     * @param email - Customer email address to search
     */
    async searchCustomerByEmail(email: string): Promise<void> {
        try {
            await this.txtFilterEmail.fill(email);
            await Promise.all([
                this.page.waitForURL((url) => url.searchParams.get('filter_email') === email),
                this.btnFilter.click(),
            ]);
            await this.customerRows.filter({ hasText: email }).first().waitFor({ state: 'visible' });
        } catch (error) {
            console.log(`Error filtering customer by email "${email}": ${error}`);
            throw error;
        }
    }

    /**
     * Checks whether a customer with the given email appears in the table
     * @param email - Customer email address
     * @returns Promise<boolean> - true if matching customer row is visible
     */
    async isCustomerPresentInList(email: string): Promise<boolean> {
        try {
            return await this.customerRows.filter({ hasText: email }).first().isVisible();
        } catch (error) {
            console.log(`Error verifying customer presence in list: ${error}`);
            return false;
        }
    }

    /**
     * Opens the Edit Customer form for the customer matching the email address
     * @param email - Customer email address
     */
    async openCustomerEditByEmail(email: string): Promise<void> {
        try {
            const customerRow = this.customerRows.filter({ hasText: email }).first();
            await customerRow.getByRole('link', { name: 'Edit' }).click();
            await this.txtFirstName.waitFor({ state: 'visible' });
        } catch (error) {
            console.log(`Error opening Edit page for customer "${email}": ${error}`);
            throw error;
        }
    }

    /**
     * Reads customer fields from the Edit Customer General tab
     * @returns Promise<AdminCustomerDetails> - Customer details displayed in Admin Portal
     */
    async getCustomerDetails(): Promise<AdminCustomerDetails> {
        try {
            const firstName = (await this.txtFirstName.inputValue()).trim();
            const lastName = (await this.txtLastName.inputValue()).trim();
            const email = (await this.txtEmail.inputValue()).trim();
            const isEnabled = await this.chkStatus.isChecked();

            return { firstName, lastName, email, isEnabled };
        } catch (error) {
            console.log(`Error reading customer details in Admin Portal: ${error}`);
            throw error;
        }
    }
}
