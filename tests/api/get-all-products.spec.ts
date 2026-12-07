/**
 * Test Case: Get All Products
 *
 * Tags: @master @sanity @api
 *
 * Steps:
 * 1) Send GET request to GET_ALL_PRODUCTS
 * 2) Verify status 200, non-empty array, and important product fields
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

    test('GET - All Products @master @sanity @api', async ({ request }) => {
        const response = await request.get(`${BASE_URL}${Routes.GET_ALL_PRODUCTS}`);

        expect(response.status(), 'Expected HTTP 200 when retrieving all products').toBe(200);

        const products = (await response.json()) as Product[];

        expect(Array.isArray(products), 'Products response should be an array').toBeTruthy();
        expect(products.length, 'Products array should contain at least one product').toBeGreaterThan(0);

        for (const product of products) {
            expect(typeof product.id, 'Product id should be a number').toBe('number');
            expect(product.title.length, 'Product title should be non-empty').toBeGreaterThan(0);
            expect(typeof product.price, 'Product price should be a number').toBe('number');
            expect(product.category.length, 'Product category should be non-empty').toBeGreaterThan(0);
            expect(product.image.length, 'Product image should be non-empty').toBeGreaterThan(0);
        }
    });
});
