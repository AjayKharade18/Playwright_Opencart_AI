/**
 * Test Case: Get User Cart
 *
 * Tags: @master @regression @api
 *
 * Steps:
 * 1) Send GET request to GET_USER_CART for a valid user ID
 * 2) Verify status 200 and every returned cart belongs to requested user
 */

import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routes';

dotenv.config();

interface Cart {
    id: number;
    userId: number;
}

test.describe('Carts API Tests', () => {
    const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;
    const USER_ID = Number(process.env.USER_ID ?? 1);

    test('GET - User Cart @master @regression @api', async ({ request }) => {
        const endpoint = Routes.GET_USER_CART.replace('{userId}', String(USER_ID));
        const response = await request.get(`${BASE_URL}${endpoint}`);

        expect(response.status(), `Expected HTTP 200 for carts belonging to user ID ${USER_ID}`).toBe(200);

        const carts = (await response.json()) as Cart[];

        expect(Array.isArray(carts), 'User carts response should be an array').toBeTruthy();
        expect(carts.length, `Expected at least one cart for user ID ${USER_ID}`).toBeGreaterThan(0);

        for (const cart of carts) {
            expect(cart.userId, `Cart ${cart.id} should belong to user ID ${USER_ID}`).toBe(USER_ID);
        }
    });
});
