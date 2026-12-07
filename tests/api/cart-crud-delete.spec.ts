/**
 * Test Case: Cart CRUD - Delete
 *
 * Tags: @master @regression @api
 *
 * Steps:
 * 1) Send DELETE request to DELETE_CART for a valid cart ID
 * 2) Verify status 200 and deleted cart response body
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
    const CART_ID = Number(process.env.CART_ID ?? 1);

    test('DELETE - Delete Cart @master @regression @api', async ({ request }) => {
        const endpoint = Routes.DELETE_CART.replace('{id}', String(CART_ID));

        const response = await request.delete(`${BASE_URL}${endpoint}`);

        expect(response.status(), `Expected HTTP 200 when deleting cart ID ${CART_ID}`).toBe(200);

        const rawBody = (await response.text()).trim();
        if (rawBody.length > 0) {
            const deletedCart = JSON.parse(rawBody) as Cart | null;
            if (deletedCart !== null) {
                expect(deletedCart.id, 'Deleted cart ID should match requested ID').toBe(CART_ID);
            }
        }
    });
});
