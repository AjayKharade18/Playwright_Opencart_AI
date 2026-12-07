/**
 * Test Case: Get Users with Limit
 *
 * Tags: @master @regression @api
 *
 * Steps:
 * 1) Send GET request to GET_USERS_WITH_LIMIT with a predefined limit
 * 2) Verify status 200, array response, and matching user count
 */

import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routes';

dotenv.config();

interface User {
    id: number;
}

test.describe('Users API Tests', () => {
    const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;
    const LIMIT = Number(process.env.LIMIT ?? 3);

    test('GET - Users with Limit @master @regression @api', async ({ request }) => {
        const endpoint = Routes.GET_USERS_WITH_LIMIT.replace('{limit}', String(LIMIT));
        const response = await request.get(`${BASE_URL}${endpoint}`);

        expect(response.status(), `Expected HTTP 200 for users limit=${LIMIT}`).toBe(200);

        const users = (await response.json()) as User[];

        expect(Array.isArray(users), 'Limited users response should be an array').toBeTruthy();
        expect(users.length, `Expected exactly ${LIMIT} users`).toBe(LIMIT);
    });
});
