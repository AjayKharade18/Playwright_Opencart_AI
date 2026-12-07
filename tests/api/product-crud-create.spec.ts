/**
 * Test Case: Product CRUD - Create
 *
 * Tags: @master @regression @api
 *
 * Steps:
 * 1) Send POST request to CREATE_PRODUCT with product data
 * 2) Verify status 201, returned ID, and submitted product details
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

    test('POST - Create Product @master @regression @api', async ({ request }) => {
        const payload = RandomDataUtil.generateProductPayload();

        const response = await request.post(`${BASE_URL}${Routes.CREATE_PRODUCT}`, {
            data: payload,
        });

        expect(response.status(), 'Expected HTTP 201 when creating a product').toBe(201);

        const createdProduct = (await response.json()) as Product;

        expect(typeof createdProduct.id, 'Created product should return a numeric ID').toBe('number');
        expect(createdProduct.id, 'Created product ID should be positive').toBeGreaterThan(0);
        expect(createdProduct.title, 'Created product title should match submitted payload').toBe(payload.title);
        expect(createdProduct.price, 'Created product price should match submitted payload').toBe(payload.price);
        expect(createdProduct.description, 'Created product description should match payload').toBe(
            payload.description
        );
        expect(createdProduct.image, 'Created product image should match payload').toBe(payload.image);
        expect(createdProduct.category, 'Created product category should match payload').toBe(payload.category);
    });
});
