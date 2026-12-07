/**
 * Test Case: Get All Users
 *
 * Tags: @master @sanity @api
 *
 * Steps:
 * 1) Send GET request to GET_ALL_USERS
 * 2) Verify status 200 and non-empty user array
 */

import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routes';

dotenv.config();

interface User {
    id: number;
    email: string;
    username: string;
    name: {
        firstname: string;
        lastname: string;
    };
}

test.describe('Users API Tests', () => {
    const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;

    test('GET - All Users @master @sanity @api', async ({ request }) => {
        const response = await request.get(`${BASE_URL}${Routes.GET_ALL_USERS}`);

        expect(response.status(), 'Expected HTTP 200 when retrieving all users').toBe(200);

        const users = (await response.json()) as User[];

        expect(Array.isArray(users), 'Users response should be an array').toBeTruthy();
        expect(users.length, 'Users array should not be empty').toBeGreaterThan(0);

        for (const user of users) {
            expect(typeof user.id, 'User id should be a number').toBe('number');
            expect(user.email.length, 'User email should be non-empty').toBeGreaterThan(0);
            expect(user.username.length, 'User username should be non-empty').toBeGreaterThan(0);
            expect(user.name?.firstname.length, 'User firstname should be non-empty').toBeGreaterThan(0);
        }
    });
});
