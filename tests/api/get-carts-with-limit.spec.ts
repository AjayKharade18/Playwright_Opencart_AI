/**
 * Test Case: Get Carts with Limit
 *
 * Tags: @master @regression @api
 *
 * Steps:
 * 1) Send GET request to GET_CARTS_WITH_LIMIT with a predefined limit
 * 2) Verify status 200, array response, and matching cart count
 */

import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routes';

dotenv.config();

interface Cart {
    id: number;
}

test.describe('Carts API Tests', () => {
    const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;
    const LIMIT = Number(process.env.LIMIT ?? 3);

    test('GET - Carts with Limit @master @regression @api', async ({ request }) => {
        const endpoint = Routes.GET_CARTS_WITH_LIMIT.replace('{limit}', String(LIMIT));
        const response = await request.get(`${BASE_URL}${endpoint}`);

        expect(response.status(), `Expected HTTP 200 for carts limit=${LIMIT}`).toBe(200);

        const carts = (await response.json()) as Cart[];

        expect(Array.isArray(carts), 'Limited carts response should be an array').toBeTruthy();
        expect(carts.length, `Expected exactly ${LIMIT} carts`).toBe(LIMIT);
    });
});
