/**
 * Test Case: Product Response Schema
 *
 * Tags: @master @sanity @api
 *
 * Steps:
 * 1) Retrieve product via GET_PRODUCT_BY_ID and verify status 200
 * 2) Validate response body against api/schemas/product_api_schema.json using AJV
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
    const PRODUCT_ID = Number(process.env.PRODUCT_ID ?? 1);

    test('GET - Product Response Schema Validation @master @sanity @api', async ({ request }) => {
        const endpoint = Routes.GET_PRODUCT_BY_ID.replace('{id}', String(PRODUCT_ID));
        const response = await request.get(`${BASE_URL}${endpoint}`);

        expect(response.status(), `Expected HTTP 200 for product ID ${PRODUCT_ID}`).toBe(200);

        const product = await response.json();
        const schema = DataProvider.readJson('./api/schemas/product_api_schema.json') as Record<string, unknown>;
        const validate = ajv.compile(schema);
        const isValid = validate(product);

        expect(
            isValid,
            `Product response does not match schema: ${ajv.errorsText(validate.errors)}`
        ).toBeTruthy();
    });
});
