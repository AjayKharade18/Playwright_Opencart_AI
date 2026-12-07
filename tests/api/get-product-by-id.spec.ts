/**
 * Test Case: Get Product by ID
 *
 * Tags: @master @sanity @api
 *
 * Steps:
 * 1) Send GET request to GET_PRODUCT_BY_ID with a valid product ID
 * 2) Verify status 200, matching ID, and important product properties
 */

import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routes';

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

    test('GET - Product by ID @master @sanity @api', async ({ request }) => {
        const endpoint = Routes.GET_PRODUCT_BY_ID.replace('{id}', String(PRODUCT_ID));
        const response = await request.get(`${BASE_URL}${endpoint}`);

        expect(response.status(), `Expected HTTP 200 for product ID ${PRODUCT_ID}`).toBe(200);

        const product = (await response.json()) as Product;

        expect(product.id, 'Returned product ID should match requested ID').toBe(PRODUCT_ID);
        expect(typeof product.title, 'Product title should be a string').toBe('string');
        expect(product.title.length, 'Product title should not be empty').toBeGreaterThan(0);
        expect(typeof product.price, 'Product price should be a number').toBe('number');
        expect(product.price, 'Product price should be positive').toBeGreaterThan(0);
        expect(typeof product.description, 'Product description should be a string').toBe('string');
        expect(typeof product.category, 'Product category should be a string').toBe('string');
        expect(typeof product.image, 'Product image should be a string').toBe('string');
    });
});
