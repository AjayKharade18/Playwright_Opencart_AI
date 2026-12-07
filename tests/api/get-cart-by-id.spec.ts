/**
 * Test Case: Get Cart by ID
 *
 * Tags: @master @sanity @api
 *
 * Steps:
 * 1) Send GET request to GET_CART_BY_ID for a valid cart ID
 * 2) Verify status 200 and matching cart ID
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
    const CART_ID = Number(process.env.CART_ID ?? 1);

    test('GET - Cart by ID @master @sanity @api', async ({ request }) => {
        const endpoint = Routes.GET_CART_BY_ID.replace('{id}', String(CART_ID));
        const response = await request.get(`${BASE_URL}${endpoint}`);

        expect(response.status(), `Expected HTTP 200 for cart ID ${CART_ID}`).toBe(200);

        const cart = (await response.json()) as Cart;

        expect(cart.id, 'Returned cart ID should match requested ID').toBe(CART_ID);
        expect(typeof cart.userId, 'Cart userId should be a number').toBe('number');
        expect(typeof cart.date, 'Cart date should be a string').toBe('string');
        expect(Array.isArray(cart.products), 'Cart products should be an array').toBeTruthy();
        expect(cart.products.length, 'Cart should contain at least one product').toBeGreaterThan(0);
    });
});
