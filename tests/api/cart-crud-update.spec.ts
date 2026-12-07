/**
 * Test Case: Cart CRUD - Update
 *
 * Tags: @master @regression @api
 *
 * Steps:
 * 1) Retrieve existing cart and build updated payload with changed product quantity
 * 2) Send PUT request to UPDATE_CART and verify status 200 and updated values
 */

import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routes';
import { RandomDataUtil } from '../../utils/dataGenerator';

dotenv.config();

interface Cart {
    id: number;
    userId: number;
    date: string;
    products: Array<{ productId: number; quantity: number }>;
}

test.describe('Carts API Tests', () => {
    const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;
    const CART_ID = Number(process.env.CART_ID ?? 1);
    const USER_ID = Number(process.env.USER_ID ?? 1);

    test('PUT - Update Cart @master @regression @api', async ({ request }) => {
        const getResponse = await request.get(
            `${BASE_URL}${Routes.GET_CART_BY_ID.replace('{id}', String(CART_ID))}`
        );
        expect(getResponse.status(), `Expected HTTP 200 retrieving existing cart ID ${CART_ID}`).toBe(200);
        const existingCart = (await getResponse.json()) as Cart;

        const updatedPayload = RandomDataUtil.generateUpdatedCartPayload(USER_ID);
        const originalQuantity = existingCart.products[0]?.quantity ?? 1;
        updatedPayload.products[0].quantity = originalQuantity + 1;

        const endpoint = Routes.UPDATE_CART.replace('{id}', String(CART_ID));
        const response = await request.put(`${BASE_URL}${endpoint}`, {
            data: updatedPayload,
        });

        expect(response.status(), `Expected HTTP 200 when updating cart ID ${CART_ID}`).toBe(200);

        const updatedCart = (await response.json()) as Cart;

        expect(updatedCart.id, 'Updated cart ID should match requested ID').toBe(CART_ID);
        expect(updatedCart.userId, 'Updated cart userId should reflect payload').toBe(updatedPayload.userId);
        expect(updatedCart.date, 'Updated cart date should reflect payload').toBe(updatedPayload.date);
        expect(
            updatedCart.products[0].quantity,
            'Updated cart product quantity should reflect changed quantity'
        ).toBe(updatedPayload.products[0].quantity);
        expect(updatedCart.products[0].quantity, 'Updated quantity should differ from original').not.toBe(
            originalQuantity
        );
    });
});
