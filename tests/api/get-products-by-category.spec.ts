/**
 * Test Case: Get Products by Category
 *
 * Tags: @master @regression @api
 *
 * Steps:
 * 1) Send GET request to GET_PRODUCTS_BY_CATEGORY for "electronics"
 * 2) Verify status 200, array response, and matching category on every product
 */

import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routes';

dotenv.config();

interface Product {
    id: number;
    category: string;
}

test.describe('Products API Tests', () => {
    const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;

    test('GET - Products by Category @master @regression @api', async ({ request }) => {
        const category = 'electronics';
        const endpoint = Routes.GET_PRODUCTS_BY_CATEGORY.replace('{category}', category);
        const response = await request.get(`${BASE_URL}${endpoint}`);

        expect(response.status(), `Expected HTTP 200 for category "${category}"`).toBe(200);

        const products = (await response.json()) as Product[];

        expect(Array.isArray(products), 'Category products response should be an array').toBeTruthy();
        expect(products.length, `Category "${category}" should return at least one product`).toBeGreaterThan(0);

        for (const product of products) {
            expect(product.category, `Product ${product.id} should belong to "${category}"`).toBe(category);
        }
    });
});
