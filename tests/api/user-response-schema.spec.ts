/**
 * Test Case: User Response Schema
 *
 * Tags: @master @sanity @api
 *
 * Steps:
 * 1) Retrieve user via GET_USER_BY_ID and verify status 200
 * 2) Validate response body against api/schemas/user_api_schema.json using AJV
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
    const USER_ID = Number(process.env.USER_ID ?? 1);

    test('GET - User Response Schema Validation @master @sanity @api', async ({ request }) => {
        const endpoint = Routes.GET_USER_BY_ID.replace('{id}', String(USER_ID));
        const response = await request.get(`${BASE_URL}${endpoint}`);

        expect(response.status(), `Expected HTTP 200 for user ID ${USER_ID}`).toBe(200);

        const user = await response.json();
        const schema = DataProvider.readJson('./api/schemas/user_api_schema.json') as Record<string, unknown>;
        const validate = ajv.compile(schema);
        const isValid = validate(user);

        expect(
            isValid,
            `User response does not match schema: ${ajv.errorsText(validate.errors)}`
        ).toBeTruthy();
    });
});
