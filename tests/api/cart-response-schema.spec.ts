/**
 * Test Case: Cart Response Schema
 *
 * Tags: @master @sanity @api
 *
 * Steps:
 * 1) Retrieve cart via GET_CART_BY_ID and verify status 200
 * 2) Validate response body against api/schemas/cart_api_schema.json using AJV
 */

import { test, expect } from '@playwright/test';
import Ajv from 'ajv';
import dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routes';
import { DataProvider } from '../../utils/DataReader';

dotenv.config();

const ajv = new Ajv({ allErrors: true });

test.describe('JSON Schema Validation API Tests', () => {
    const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;
    const CART_ID = Number(process.env.CART_ID ?? 1);

    test('GET - Cart Response Schema Validation @master @sanity @api', async ({ request }) => {
        const endpoint = Routes.GET_CART_BY_ID.replace('{id}', String(CART_ID));
        const response = await request.get(`${BASE_URL}${endpoint}`);

        expect(response.status(), `Expected HTTP 200 for cart ID ${CART_ID}`).toBe(200);

        const cart = await response.json();
        const schema = DataProvider.readJson('./api/schemas/cart_api_schema.json') as Record<string, unknown>;
        const validate = ajv.compile(schema);
        const isValid = validate(cart);

        expect(
            isValid,
            `Cart response does not match schema: ${ajv.errorsText(validate.errors)}`
        ).toBeTruthy();
    });
});
