/**
 * Test Case: User CRUD - Delete
 *
 * Tags: @master @regression @api
 *
 * Steps:
 * 1) Send DELETE request to DELETE_USER for a valid user ID
 * 2) Verify status 200 and deleted user response body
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
    const USER_ID = Number(process.env.USER_ID ?? 1);

    test('DELETE - Delete User @master @regression @api', async ({ request }) => {
        const endpoint = Routes.DELETE_USER.replace('{id}', String(USER_ID));

        const response = await request.delete(`${BASE_URL}${endpoint}`);

        expect(response.status(), `Expected HTTP 200 when deleting user ID ${USER_ID}`).toBe(200);

        const rawBody = (await response.text()).trim();
        if (rawBody.length > 0) {
            const deletedUser = JSON.parse(rawBody) as User | null;
            if (deletedUser !== null) {
                expect(deletedUser.id, 'Deleted user ID should match requested ID').toBe(USER_ID);
            }
        }
    });
});
