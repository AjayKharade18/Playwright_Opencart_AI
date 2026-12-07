/**
 * Test Case: Product CRUD - Delete
 *
 * Tags: @master @regression @api
 *
 * Steps:
 * 1) Send DELETE request to DELETE_PRODUCT for a valid product ID
 * 2) Verify status 200 and deleted product response body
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
    const PRODUCT_ID = Number(process.env.PRODUCT_ID ?? 1);

    test('DELETE - Delete Product @master @regression @api', async ({ request }) => {
        const endpoint = Routes.DELETE_PRODUCT.replace('{id}', String(PRODUCT_ID));

        const response = await request.delete(`${BASE_URL}${endpoint}`);

        expect(response.status(), `Expected HTTP 200 when deleting product ID ${PRODUCT_ID}`).toBe(200);

        const rawBody = (await response.text()).trim();
        if (rawBody.length > 0) {
            const deletedProduct = JSON.parse(rawBody) as Product | null;
            if (deletedProduct !== null) {
                expect(deletedProduct.id, 'Deleted product ID should match requested ID').toBe(PRODUCT_ID);
            }
        }
    });
});
