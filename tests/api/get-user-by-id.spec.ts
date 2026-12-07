/**
 * Test Case: Get User by ID
 *
 * Tags: @master @sanity @api
 *
 * Steps:
 * 1) Send GET request to GET_USER_BY_ID for a valid user ID
 * 2) Verify status 200 and matching user ID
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
    address: {
        city: string;
    };
    phone: string;
}

test.describe('Users API Tests', () => {
    const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;
    const USER_ID = Number(process.env.USER_ID ?? 1);

    test('GET - User by ID @master @sanity @api', async ({ request }) => {
        const endpoint = Routes.GET_USER_BY_ID.replace('{id}', String(USER_ID));
        const response = await request.get(`${BASE_URL}${endpoint}`);

        expect(response.status(), `Expected HTTP 200 for user ID ${USER_ID}`).toBe(200);

        const user = (await response.json()) as User;

        expect(user.id, 'Returned user ID should match requested ID').toBe(USER_ID);
        expect(typeof user.email, 'User email should be a string').toBe('string');
        expect(typeof user.username, 'User username should be a string').toBe('string');
        expect(user.name?.firstname, 'User firstname should exist').toBeTruthy();
        expect(user.name?.lastname, 'User lastname should exist').toBeTruthy();
        expect(user.address?.city, 'User address city should exist').toBeTruthy();
        expect(typeof user.phone, 'User phone should be a string').toBe('string');
    });
});
