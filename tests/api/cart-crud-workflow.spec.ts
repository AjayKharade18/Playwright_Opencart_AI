/**
 * Test Case: Cart CRUD Workflow
 *
 * Tags: @master @end-to-end @regression @api
 *
 * Steps:
 * 1) Create cart using CREATE_CART and extract ID
 * 2) Update the created cart product quantity using UPDATE_CART
 * 3) Delete the created cart using DELETE_CART
 */

import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routes';
import { RandomDataUtil } from '../../utils/dataGenerator';

dotenv.config();

interface CartResponse {
    id: number;
    userId: number;
    date: string;
    products: Array<{
        productId: number;
        quantity: number;
    }>;
}

test.describe('End-to-End API CRUD Workflows', () => {
    const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;
    const USER_ID = Number(process.env.USER_ID ?? 1);

    test('E2E - Cart CRUD Workflow @master @end-to-end @regression @api', async ({ request }) => {
        const createPayload = RandomDataUtil.generateCartPayload(USER_ID);
        let createdCartId = 0;
        let initialQuantity = 0;

        await test.step('1) Create a new cart', async () => {
            const createResponse = await request.post(`${BASE_URL}${Routes.CREATE_CART}`, {
                data: createPayload,
            });

            expect(createResponse.status(), 'Expected HTTP 201 when creating a cart').toBe(201);

            const createdCart = (await createResponse.json()) as CartResponse;
            expect(typeof createdCart.id, 'Created cart ID should be numeric').toBe('number');
            expect(createdCart.id, 'Created cart ID should be positive').toBeGreaterThan(0);
            expect(createdCart.userId, 'Created cart userId should match payload').toBe(createPayload.userId);
            expect(createdCart.products, 'Created cart products should match payload').toEqual(createPayload.products);

            createdCartId = createdCart.id;
            initialQuantity = createdCart.products[0].quantity;
        });

        await test.step('2) Update the created cart product quantity using extracted ID', async () => {
            const updatePayload = RandomDataUtil.generateUpdatedCartPayload(USER_ID);
            updatePayload.products[0].quantity = initialQuantity + 2;

            const updateEndpoint = Routes.UPDATE_CART.replace('{id}', String(createdCartId));
            const updateResponse = await request.put(`${BASE_URL}${updateEndpoint}`, {
                data: updatePayload,
            });

            expect(updateResponse.status(), `Expected HTTP 200 updating cart ${createdCartId}`).toBe(200);

            const updatedCart = (await updateResponse.json()) as CartResponse;
            expect(updatedCart.id, 'Updated cart ID should match created ID').toBe(createdCartId);
            expect(updatedCart.userId, 'Updated cart userId should match payload').toBe(updatePayload.userId);
            expect(updatedCart.products[0].quantity, 'Updated cart quantity should match submitted quantity').toBe(
                updatePayload.products[0].quantity
            );
            expect(updatedCart.products[0].quantity, 'Updated quantity should differ from initial quantity').not.toBe(
                initialQuantity
            );
        });

        await test.step('3) Delete the created cart using extracted ID', async () => {
            const deleteEndpoint = Routes.DELETE_CART.replace('{id}', String(createdCartId));
            const deleteResponse = await request.delete(`${BASE_URL}${deleteEndpoint}`);

            expect(deleteResponse.status(), `Expected HTTP 200 deleting cart ${createdCartId}`).toBe(200);
        });
    });
});
