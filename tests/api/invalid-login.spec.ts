/**
 * Test Case: Invalid Login
 *
 * Tags: @master @regression @api
 *
 * Steps:
 * 1) Send POST request to AUTH_LOGIN with invalid username and password
 * 2) Verify status 401 and expected error message
 */

import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routes';
import { RandomDataUtil } from '../../utils/dataGenerator';

dotenv.config();

test.describe('Authentication API Tests', () => {
    const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;

    test('POST - Invalid Login @master @regression @api', async ({ request }) => {
        const invalidPayload = RandomDataUtil.generateInvalidLoginPayload();

        const response = await request.post(`${BASE_URL}${Routes.AUTH_LOGIN}`, {
            data: invalidPayload,
        });

        expect(response.status(), 'Expected HTTP 401 for invalid login credentials').toBe(401);

        const errorMessage = (await response.text()).trim();
        expect(errorMessage, 'Expected authentication failure message').toBe(
            'username or password is incorrect'
        );
    });
});
