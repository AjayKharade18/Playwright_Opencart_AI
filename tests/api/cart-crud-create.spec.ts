/**
 * Test Case: Cart CRUD - Create
 *
 * Tags: @master @regression @api
 *
 * Steps:
 * 1) Send POST request to CREATE_CART with userId and products list
 * 2) Verify status 201, returned cart ID, userId, and products
 */

import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routes';
import { RandomDataUtil } from '../../utils/dataGenerator';

dotenv.config();

interface Cart {
    id: number;
    userId: number;
    date: string;
    products: Array<{ productId: number; quantity: number }>;
}

test.describe('Carts API Tests', () => {
    const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;
    const USER_ID = Number(process.env.USER_ID ?? 1);

    test('POST - Create Cart @master @regression @api', async ({ request }) => {
        const payload = RandomDataUtil.generateCartPayload(USER_ID);

        const response = await request.post(`${BASE_URL}${Routes.CREATE_CART}`, {
            data: payload,
        });

        expect(response.status(), 'Expected HTTP 201 when creating a cart').toBe(201);

        const createdCart = (await response.json()) as Cart;

        expect(typeof createdCart.id, 'Created cart should return a numeric ID').toBe('number');
        expect(createdCart.id, 'Created cart ID should be positive').toBeGreaterThan(0);
        expect(createdCart.userId, 'Created cart userId should match payload').toBe(payload.userId);
        expect(createdCart.date, 'Created cart date should match payload').toBe(payload.date);
        expect(createdCart.products, 'Created cart products should match payload').toEqual(payload.products);
    });
});
