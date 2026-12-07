/**
 * Test Case: User CRUD - Create
 *
 * Tags: @master @regression @api
 *
 * Steps:
 * 1) Send POST request to CREATE_USER with valid user information
 * 2) Verify status 201 and generated user ID
 */

import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routes';
import { RandomDataUtil } from '../../utils/dataGenerator';

dotenv.config();

interface CreatedUserResponse {
    id: number;
    email?: string;
    username?: string;
}

test.describe('Users API Tests', () => {
    const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;

    test('POST - Create User @master @regression @api', async ({ request }) => {
        const payload = RandomDataUtil.generateUserPayload();

        const response = await request.post(`${BASE_URL}${Routes.CREATE_USER}`, {
            data: payload,
        });

        expect(response.status(), 'Expected HTTP 201 when creating a user').toBe(201);

        const createdUser = (await response.json()) as CreatedUserResponse;

        expect(typeof createdUser.id, 'Created user should return a numeric ID').toBe('number');
        expect(createdUser.id, 'Created user ID should be positive').toBeGreaterThan(0);

        if (createdUser.email !== undefined) {
            expect(createdUser.email, 'Returned email should match payload').toBe(payload.email);
        }
        if (createdUser.username !== undefined) {
            expect(createdUser.username, 'Returned username should match payload').toBe(payload.username);
        }
    });
});
