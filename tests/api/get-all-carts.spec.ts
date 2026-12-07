/**
 * Test Case: Get All Carts
 *
 * Tags: @master @sanity @api
 *
 * Steps:
 * 1) Send GET request to GET_ALL_CARTS
 * 2) Verify status 200 and non-empty cart array
 */

import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routes';

dotenv.config();

interface Cart {
    id: number;
    userId: number;
    date: string;
    products: Array<{ productId: number; quantity: number }>;
}

test.describe('Carts API Tests', () => {
    const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;

    test('GET - All Carts @master @sanity @api', async ({ request }) => {
        const response = await request.get(`${BASE_URL}${Routes.GET_ALL_CARTS}`);

        expect(response.status(), 'Expected HTTP 200 when retrieving all carts').toBe(200);

        const carts = (await response.json()) as Cart[];

        expect(Array.isArray(carts), 'Carts response should be an array').toBeTruthy();
        expect(carts.length, 'Carts array should not be empty').toBeGreaterThan(0);

        for (const cart of carts) {
            expect(typeof cart.id, 'Cart id should be a number').toBe('number');
            expect(typeof cart.userId, 'Cart userId should be a number').toBe('number');
            expect(typeof cart.date, 'Cart date should be a string').toBe('string');
            expect(Array.isArray(cart.products), 'Cart products should be an array').toBeTruthy();
        }
    });
});
