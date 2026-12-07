/**
 * Test Case: Product CRUD Workflow
 *
 * Tags: @master @end-to-end @regression @api
 *
 * Steps:
 * 1) Create product using CREATE_PRODUCT and extract ID
 * 2) Update the created product using UPDATE_PRODUCT
 * 3) Delete the created product using DELETE_PRODUCT
 */

import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routes';
import { RandomDataUtil } from '../../utils/dataGenerator';

dotenv.config();

interface ProductResponse {
    id: number;
    title: string;
    price: number;
    description: string;
    category: string;
    image: string;
}

test.describe('End-to-End API CRUD Workflows', () => {
    const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;

    test('E2E - Product CRUD Workflow @master @end-to-end @regression @api', async ({ request }) => {
        const createPayload = RandomDataUtil.generateProductPayload();
        const updatePayload = RandomDataUtil.generateUpdatedProductPayload();
        let createdProductId = 0;

        await test.step('1) Create a new product', async () => {
            const createResponse = await request.post(`${BASE_URL}${Routes.CREATE_PRODUCT}`, {
                data: createPayload,
            });

            expect(createResponse.status(), 'Expected HTTP 201 when creating a product').toBe(201);

            const createdProduct = (await createResponse.json()) as ProductResponse;
            expect(typeof createdProduct.id, 'Created product ID should be numeric').toBe('number');
            expect(createdProduct.id, 'Created product ID should be positive').toBeGreaterThan(0);
            expect(createdProduct.title, 'Created product title should match payload').toBe(createPayload.title);

            createdProductId = createdProduct.id;
        });

        await test.step('2) Update the created product using extracted ID', async () => {
            const updateEndpoint = Routes.UPDATE_PRODUCT.replace('{id}', String(createdProductId));
            const updateResponse = await request.put(`${BASE_URL}${updateEndpoint}`, {
                data: updatePayload,
            });

            expect(updateResponse.status(), `Expected HTTP 200 updating product ${createdProductId}`).toBe(200);

            const updatedProduct = (await updateResponse.json()) as ProductResponse;
            expect(updatedProduct.id, 'Updated product ID should match created ID').toBe(createdProductId);
            expect(updatedProduct.title, 'Updated title should reflect change').toBe(updatePayload.title);
            expect(updatedProduct.price, 'Updated price should reflect change').toBe(updatePayload.price);
            expect(updatedProduct.description, 'Updated description should reflect change').toBe(
                updatePayload.description
            );
            expect(updatedProduct.category, 'Updated category should reflect change').toBe(updatePayload.category);
        });

        await test.step('3) Delete the created product using extracted ID', async () => {
            const deleteEndpoint = Routes.DELETE_PRODUCT.replace('{id}', String(createdProductId));
            const deleteResponse = await request.delete(`${BASE_URL}${deleteEndpoint}`);

            expect(deleteResponse.status(), `Expected HTTP 200 deleting product ${createdProductId}`).toBe(200);
        });
    });
});
