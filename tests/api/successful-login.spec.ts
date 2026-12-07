/**
 * Test Case: Successful Login
 *
 * Tags: @master @sanity @api
 *
 * Steps:
 * 1) Send POST request to AUTH_LOGIN with valid username and password
 * 2) Verify status 201 and non-empty token string in JSON response
 */

import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routes';

dotenv.config();

interface LoginResponse {
    token: string;
}

test.describe('Authentication API Tests', () => {
    const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;
    const USERNAME = process.env.USERNAME || '';
    const PASSWORD = process.env.PASSWORD || '';

    test('POST - Successful Login @master @sanity @api', async ({ request }) => {
        expect(USERNAME, 'USERNAME environment variable should be configured').toBeTruthy();
        expect(PASSWORD, 'PASSWORD environment variable should be configured').toBeTruthy();

        const response = await request.post(`${BASE_URL}${Routes.AUTH_LOGIN}`, {
            data: {
                username: USERNAME,
                password: PASSWORD,
            },
        });

        expect(response.status(), 'Expected HTTP 201 for valid login').toBe(201);

        const responseBody = (await response.json()) as LoginResponse;

        expect(responseBody.token, 'Authentication token should be present').toBeDefined();
        expect(typeof responseBody.token, 'Token should be a string').toBe('string');
        expect(responseBody.token.trim().length, 'Token should be a non-empty string').toBeGreaterThan(0);
    });
});
