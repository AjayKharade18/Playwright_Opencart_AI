/**
 * Test Case: Get Products with Limit
 *
 * Tags: @master @regression @api
 *
 * Steps:
 * 1) Send GET request to GET_PRODUCTS_WITH_LIMIT with a predefined limit
 * 2) Verify status 200, array response, and exact product count
 */

import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routes';

dotenv.config();

interface Product {
    id: number;
}

test.describe('Products API Tests', () => {
    const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;
    const LIMIT = Number(process.env.LIMIT ?? 3);

    test('GET - Products with Limit @master @regression @api', async ({ request }) => {
        const endpoint = Routes.GET_PRODUCTS_WITH_LIMIT.replace('{limit}', String(LIMIT));
        const response = await request.get(`${BASE_URL}${endpoint}`);

        expect(response.status(), `Expected HTTP 200 for products limit=${LIMIT}`).toBe(200);

        const products = (await response.json()) as Product[];

        expect(Array.isArray(products), 'Limited products response should be an array').toBeTruthy();
        expect(products.length, `Expected exactly ${LIMIT} products`).toBe(LIMIT);
    });
});
