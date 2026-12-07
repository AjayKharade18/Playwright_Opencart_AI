/**
 * Test Case: Sort Carts
 *
 * Tags: @master @regression @api
 *
 * Steps:
 * 1) Send GET requests to GET_CARTS_SORTED with asc and desc orders
 * 2) Verify status 200 and expected cart ID ordering for both requests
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

    test('GET - Sort Carts Ascending @master @regression @api', async ({ request }) => {
        const endpoint = Routes.GET_CARTS_SORTED.replace('{order}', 'asc');
        const response = await request.get(`${BASE_URL}${endpoint}`);

        expect(response.status(), 'Expected HTTP 200 for ascending cart sort').toBe(200);

        const carts = (await response.json()) as Cart[];
        const cartIds = carts.map((cart) => cart.id);

        expect(cartIds.length, 'Ascending carts list should not be empty').toBeGreaterThan(0);
        expect(cartIds, 'Cart IDs should follow ascending order').toEqual([...cartIds].sort((a, b) => a - b));
    });

    test('GET - Sort Carts Descending @master @regression @api', async ({ request }) => {
        const endpoint = Routes.GET_CARTS_SORTED.replace('{order}', 'desc');
        const response = await request.get(`${BASE_URL}${endpoint}`);

        expect(response.status(), 'Expected HTTP 200 for descending cart sort').toBe(200);

        const carts = (await response.json()) as Cart[];
        const cartIds = carts.map((cart) => cart.id);

        expect(cartIds.length, 'Descending carts list should not be empty').toBeGreaterThan(0);
        expect(cartIds, 'Cart IDs should follow descending order').toEqual([...cartIds].sort((a, b) => b - a));
    });
});
