/**
 * Test Case: Product CRUD - Update
 *
 * Tags: @master @regression @api
 *
 * Steps:
 * 1) Send PUT request to UPDATE_PRODUCT for a valid product ID
 * 2) Verify status 200, matching ID, and updated product fields
 */

import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routes';
import { RandomDataUtil } from '../../utils/dataGenerator';

dotenv.config();

interface Product {
    id: number;
    title: string;
    price: number;
    description: string;
    category: string;
    image: string;
}

test.describe('Products API Tests', () => {
    const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;
    const PRODUCT_ID = Number(process.env.PRODUCT_ID ?? 1);

    test('PUT - Update Product @master @regression @api', async ({ request }) => {
        const updatedPayload = RandomDataUtil.generateUpdatedProductPayload();
        const endpoint = Routes.UPDATE_PRODUCT.replace('{id}', String(PRODUCT_ID));

        const response = await request.put(`${BASE_URL}${endpoint}`, {
            data: updatedPayload,
        });

        expect(response.status(), `Expected HTTP 200 when updating product ID ${PRODUCT_ID}`).toBe(200);

        const updatedProduct = (await response.json()) as Product;

        expect(updatedProduct.id, 'Updated product ID should match requested ID').toBe(PRODUCT_ID);
        expect(updatedProduct.title, 'Updated product title should reflect change').toBe(updatedPayload.title);
        expect(updatedProduct.price, 'Updated product price should reflect change').toBe(updatedPayload.price);
        expect(updatedProduct.description, 'Updated product description should reflect change').toBe(
            updatedPayload.description
        );
        expect(updatedProduct.image, 'Updated product image should reflect change').toBe(updatedPayload.image);
        expect(updatedProduct.category, 'Updated product category should reflect change').toBe(
            updatedPayload.category
        );
    });
});
