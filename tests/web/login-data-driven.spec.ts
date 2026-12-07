/**
 * Test Case: Login Flow (Data Driven using External CSV File)
 *
 * Tags: @master @datadriven @regression
 *
 * Steps:
 * 1) Load login datasets from testdata/opencart_logindata.csv
 * 2) For each row, open Login page and submit email/password
 * 3) Validate success or failure matching the expected column
 */

import { test, expect } from '../../fixtures/pageFixtures';
import { DataProvider } from '../../utils/DataReader';

interface LoginTestData {
    testName: string;
    email: string;
    password: string;
    expected: 'success' | 'failure';
}

const loginDataPath = 'testdata/opencart_logindata.csv';
const loginDatasets = DataProvider.readCsv(loginDataPath) as LoginTestData[];

for (const data of loginDatasets) {
    test(`Login data-driven test: ${data.testName} @master @datadriven @regression @web`, async ({
        homePage,
        loginPage,
        myAccountPage,
    }) => {
        const email = data.email.trim() === '' ? '' : data.email;
        const password = data.password.trim() === '' ? '' : data.password;

        await test.step('1) Navigate to My Account -> Login', async () => {
            await homePage.clickMyAccount();
            await homePage.clickLogin();
            expect(await loginPage.isLoginPageExists()).toBeTruthy();
        });

        await test.step(`2) Submit credentials for "${data.testName}"`, async () => {
            await loginPage.login(email, password);
        });

        await test.step(`3) Validate expected outcome (${data.expected})`, async () => {
            if (data.expected === 'success') {
                expect(await myAccountPage.isMyAccountPageExists()).toBeTruthy();
            } else {
                const warningMessage = await loginPage.getLoginErrorMessage();
                expect(warningMessage).toMatch(
                    /Warning: No match for E-Mail Address and\/or Password\.|Warning: Your account has exceeded allowed number of login attempts/
                );
                expect(await loginPage.isLoginPageExists()).toBeTruthy();
            }
        });

        console.log(`✅ Data-driven login test "${data.testName}" (${data.expected}) passed!`);
    });
}
