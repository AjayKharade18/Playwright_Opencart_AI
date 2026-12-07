/**
 * Test Case: Get All Product Categories
 *
 * Tags: @master @sanity @api
 *
 * Steps:
 * 1) Send GET request to GET_ALL_CATEGORIES
 * 2) Verify status 200 and non-empty array of category names
 */

import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routes';

dotenv.config();

test.describe('Products API Tests', () => {
    const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;

    test('GET - All Product Categories @master @sanity @api', async ({ request }) => {
        const response = await request.get(`${BASE_URL}${Routes.GET_ALL_CATEGORIES}`);

        expect(response.status(), 'Expected HTTP 200 when retrieving product categories').toBe(200);

        const categories = (await response.json()) as string[];

        expect(Array.isArray(categories), 'Categories response should be an array').toBeTruthy();
        expect(categories.length, 'Categories array should not be empty').toBeGreaterThan(0);

        for (const category of categories) {
            expect(typeof category, 'Each category should be a string').toBe('string');
            expect(category.trim().length, 'Each category should be non-empty').toBeGreaterThan(0);
        }
    });
});
