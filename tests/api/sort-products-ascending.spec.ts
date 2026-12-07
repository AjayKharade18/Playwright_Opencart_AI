/**
 * Test Case: Sort Products - Ascending
 *
 * Tags: @master @regression @api
 *
 * Steps:
 * 1) Send GET request to GET_PRODUCTS_SORTED with order=asc
 * 2) Verify status 200 and ascending order of product IDs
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

    test('GET - Sort Products Ascending @master @regression @api', async ({ request }) => {
        const endpoint = Routes.GET_PRODUCTS_SORTED.replace('{order}', 'asc');
        const response = await request.get(`${BASE_URL}${endpoint}`);

        expect(response.status(), 'Expected HTTP 200 for ascending product sort').toBe(200);

        const products = (await response.json()) as Product[];
        const productIds = products.map((product) => product.id);
        const expectedAscending = [...productIds].sort((a, b) => a - b);

        expect(productIds.length, 'Sorted products list should not be empty').toBeGreaterThan(0);
        expect(productIds, 'Product IDs should be sorted in ascending order').toEqual(expectedAscending);
    });
});
