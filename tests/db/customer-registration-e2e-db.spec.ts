/**
 * Test Case: OpenCart UI + Admin + MySQL End-to-End Customer Registration Validation
 *
 * Tags: @master @end-to-end @regression @db
 *
 * Steps:
 * 1) Register a new customer through the OpenCart storefront UI using unique generated data
 * 2) Log in to the OpenCart Admin Portal, search the customer by email, and validate details
 * 3) Query the MySQL `oc_customer` table via dbClient and validate the persisted record
 */

import dotenv from 'dotenv';
import { test, expect } from '../../fixtures/pageFixtures';
import { RandomDataUtil } from '../../utils/dataGenerator';
import { executeQuery } from '../../utils/dbClient';

dotenv.config();

interface CustomerDbRow {
    customer_id: number;
    firstname: string;
    lastname: string;
    email: string;
    status: number;
    date_added: Date;
}

test('OpenCart customer registration UI, Admin, and MySQL validation @master @end-to-end @regression @db', async ({
    homePage,
    registrationPage,
    adminLoginPage,
}) => {
    const ADMIN_URL = process.env.ADMIN_URL || '';
    const ADMIN_USERNAME = process.env.ADMIN_USERNAME || '';
    const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || '';

    expect(ADMIN_URL, 'ADMIN_URL environment variable should be configured').toBeTruthy();
    expect(ADMIN_USERNAME, 'ADMIN_USERNAME environment variable should be configured').toBeTruthy();
    expect(ADMIN_PASSWORD, 'ADMIN_PASSWORD environment variable should be configured').toBeTruthy();

    const customerData = {
        firstName: RandomDataUtil.getFirstName(),
        lastName: RandomDataUtil.getLastName(),
        email: RandomDataUtil.getEmail().toLowerCase(),
        password: RandomDataUtil.getPassword(10),
    };

    await test.step('1) Register a customer through the frontend UI', async () => {
        expect(await homePage.isHomePageExists(), 'Storefront Home page should be displayed').toBeTruthy();
        await homePage.clickMyAccount();
        await homePage.clickRegister();
        expect(await registrationPage.isRegistrationPageExists(), 'Registration page should be displayed').toBeTruthy();

        await registrationPage.completeRegistration(customerData);
        const confirmationMessage = await registrationPage.getConfirmationMessage();
        expect(confirmationMessage, 'Expected account-created confirmation message').toBe(
            'Your Account Has Been Created!'
        );
    });

    await test.step('2) Verify the customer in the OpenCart Admin Portal', async () => {
        await adminLoginPage.navigateToAdmin(ADMIN_URL);
        expect(
            await adminLoginPage.isAdminLoginPageExists(),
            'OpenCart Admin Login page should be displayed'
        ).toBeTruthy();

        const adminDashboardPage = await adminLoginPage.login(ADMIN_USERNAME, ADMIN_PASSWORD);
        expect(
            await adminDashboardPage.isDashboardPageExists(),
            'Admin Dashboard should be displayed after login'
        ).toBeTruthy();

        const adminCustomersPage = await adminDashboardPage.navigateToCustomers();
        expect(
            await adminCustomersPage.isCustomersPageExists(),
            'Admin Customers page should be displayed'
        ).toBeTruthy();

        await adminCustomersPage.searchCustomerByEmail(customerData.email);
        expect(
            await adminCustomersPage.isCustomerPresentInList(customerData.email),
            `Customer "${customerData.email}" should appear in Admin Customer List`
        ).toBeTruthy();

        await adminCustomersPage.openCustomerEditByEmail(customerData.email);
        const adminDetails = await adminCustomersPage.getCustomerDetails();

        expect(adminDetails.firstName, 'Admin first name should match registered first name').toBe(
            customerData.firstName
        );
        expect(adminDetails.lastName, 'Admin last name should match registered last name').toBe(
            customerData.lastName
        );
        expect(adminDetails.email, 'Admin email should match registered email').toBe(customerData.email);
        expect(adminDetails.isEnabled, 'Customer status in Admin Portal should be Enabled').toBeTruthy();
    });

    await test.step('3) Verify the customer record in MySQL oc_customer table', async () => {
        const rows = await executeQuery<CustomerDbRow[]>(
            'SELECT customer_id, firstname, lastname, email, status, date_added FROM oc_customer WHERE email = ?',
            [customerData.email]
        );

        expect(rows.length, `Expected exactly 1 MySQL record for email "${customerData.email}"`).toBe(1);

        const dbCustomer = rows[0];
        expect(dbCustomer.firstname, 'DB firstname should match registered first name').toBe(customerData.firstName);
        expect(dbCustomer.lastname, 'DB lastname should match registered last name').toBe(customerData.lastName);
        expect(dbCustomer.email, 'DB email should match registered email').toBe(customerData.email);
        expect(dbCustomer.status, 'DB status should be 1 (enabled)').toBe(1);
        expect(dbCustomer.date_added, 'DB date_added timestamp should exist').toBeTruthy();
    });

    console.log(`✅ Customer "${customerData.email}" verified across Frontend UI, Admin Portal, and MySQL!`);
});
