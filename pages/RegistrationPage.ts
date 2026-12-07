import { Page, Locator } from '@playwright/test';
import { MyAccountPage } from './MyAccountPage';
import { RandomDataUtil } from '../utils/dataGenerator';

export interface RegistrationUserData {
    firstName: string;
    lastName: string;
    email: string;
    telephone?: string;
    password: string;
}

export class RegistrationPage {
    private readonly page: Page;

    // Locators
    private readonly headingRegister: Locator;
    private readonly txtFirstName: Locator;
    private readonly txtLastName: Locator;
    private readonly txtEmail: Locator;
    private readonly txtTelephone: Locator;
    private readonly txtPassword: Locator;
    private readonly txtConfirmPassword: Locator;
    private readonly chkPrivacyPolicy: Locator;
    private readonly btnContinue: Locator;
    private readonly headingAccountCreated: Locator;
    private readonly lnkContinueAfterRegister: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with accessible roles and verified selectors (supports OpenCart 3 & 4)
        this.headingRegister = page.getByRole('heading', { name: 'Register Account' });
        this.txtFirstName = page.locator('#input-firstname');
        this.txtLastName = page.locator('#input-lastname');
        this.txtEmail = page.locator('#input-email');
        this.txtTelephone = page.locator('#input-telephone');
        this.txtPassword = page.locator('#input-password');
        this.txtConfirmPassword = page.locator('#input-confirm');
        this.chkPrivacyPolicy = page.locator('#form-register input[name="agree"], #content form input[name="agree"]').first();
        this.btnContinue = page.locator('#form-register, #content form').getByRole('button', { name: 'Continue' }).first();
        this.headingAccountCreated = page.getByRole('heading', { name: 'Your Account Has Been Created!' });
        this.lnkContinueAfterRegister = page.locator('#content').getByRole('link', { name: 'Continue' });
    }

    /**
     * Verifies the Registration page is displayed
     * @returns Promise<boolean> - true if Register Account heading is visible
     */
    async isRegistrationPageExists(): Promise<boolean> {
        try {
            await this.headingRegister.waitFor({ state: 'visible' });
            return await this.headingRegister.isVisible();
        } catch (error) {
            console.log(`Error checking Registration page: ${error}`);
            return false;
        }
    }

    /**
     * Fills the First Name field
     * @param firstName - Customer first name
     */
    async setFirstName(firstName: string): Promise<void> {
        await this.txtFirstName.fill(firstName);
    }

    /**
     * Fills the Last Name field
     * @param lastName - Customer last name
     */
    async setLastName(lastName: string): Promise<void> {
        await this.txtLastName.fill(lastName);
    }

    /**
     * Fills the E-Mail field
     * @param email - Customer email address
     */
    async setEmail(email: string): Promise<void> {
        await this.txtEmail.fill(email);
    }

    /**
     * Fills the Telephone field (required on OpenCart 3)
     * @param telephone - Customer phone number
     */
    async setTelephone(telephone: string): Promise<void> {
        await this.txtTelephone.fill(telephone);
    }

    /**
     * Fills the Password field
     * @param password - Customer password
     */
    async setPassword(password: string): Promise<void> {
        await this.txtPassword.fill(password);
    }

    /**
     * Fills the Password Confirm field (required on OpenCart 3)
     * @param password - Customer password confirmation
     */
    async setConfirmPassword(password: string): Promise<void> {
        await this.txtConfirmPassword.fill(password);
    }

    /**
     * Accepts the Privacy Policy checkbox
     */
    async acceptPrivacyPolicy(): Promise<void> {
        await this.chkPrivacyPolicy.check();
    }

    /**
     * Clicks the Continue button to submit the registration form
     */
    async clickContinue(): Promise<void> {
        await this.btnContinue.click();
    }

    /**
     * Completes customer registration using the supplied user data
     * @param userData - Registration details for the new customer
     */
    async completeRegistration(userData: RegistrationUserData): Promise<void> {
        try {
            await this.setFirstName(userData.firstName);
            await this.setLastName(userData.lastName);
            await this.setEmail(userData.email);
            if (await this.txtTelephone.isVisible()) {
                const telephone = userData.telephone ?? RandomDataUtil.getPhoneNumber().slice(0, 15);
                await this.setTelephone(telephone);
            }
            await this.setPassword(userData.password);
            if (await this.txtConfirmPassword.isVisible()) {
                await this.setConfirmPassword(userData.password);
            }
            await this.acceptPrivacyPolicy();
            await this.clickContinue();
            await this.headingAccountCreated.waitFor({ state: 'visible' });
        } catch (error) {
            console.log(`Error during registration: ${error}`);
            throw error;
        }
    }

    /**
     * Gets the account-created confirmation message text
     * @returns Promise<string> - Confirmation heading text
     */
    async getConfirmationMessage(): Promise<string> {
        try {
            await this.headingAccountCreated.waitFor({ state: 'visible' });
            return (await this.headingAccountCreated.textContent())?.trim() ?? '';
        } catch (error) {
            console.log(`Error getting registration confirmation message: ${error}`);
            throw error;
        }
    }

    /**
     * Clicks Continue on the account-created confirmation page to open My Account
     * @returns Promise<MyAccountPage> - Instance of MyAccountPage
     */
    async clickContinueToMyAccount(): Promise<MyAccountPage> {
        try {
            await this.lnkContinueAfterRegister.click();
            return new MyAccountPage(this.page);
        } catch (error) {
            console.log(`Error clicking Continue to My Account: ${error}`);
            throw error;
        }
    }
}
