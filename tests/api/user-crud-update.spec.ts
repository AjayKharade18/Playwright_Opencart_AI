/**
 * Test Case: User CRUD - Update
 *
 * Tags: @master @regression @api
 *
 * Steps:
 * 1) Send PUT request to UPDATE_USER for a valid user ID
 * 2) Verify status 200 and updated user fields in response
 */

import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routes';
import { RandomDataUtil } from '../../utils/dataGenerator';

dotenv.config();

interface UpdatedUserResponse {
    email: string;
    username: string;
    password: string;
    name: {
        firstname: string;
        lastname: string;
    };
    address: {
        city: string;
        street: string;
        number: number;
        zipcode: string;
        geolocation: {
            lat: string;
            long: string;
        };
    };
    phone: string;
}

test.describe('Users API Tests', () => {
    const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;
    const USER_ID = Number(process.env.USER_ID ?? 1);

    test('PUT - Update User @master @regression @api', async ({ request }) => {
        const updatePayload = RandomDataUtil.generateUserUpdatePayload();
        const endpoint = Routes.UPDATE_USER.replace('{id}', String(USER_ID));

        const response = await request.put(`${BASE_URL}${endpoint}`, {
            data: updatePayload,
        });

        expect(response.status(), `Expected HTTP 200 when updating user ID ${USER_ID}`).toBe(200);

        const updatedUser = (await response.json()) as UpdatedUserResponse;

        expect(updatedUser.email, 'Updated email should reflect submitted change').toBe(updatePayload.email);
        expect(updatedUser.username, 'Updated username should reflect submitted change').toBe(updatePayload.username);
        expect(updatedUser.name, 'Updated name should reflect submitted change').toEqual(updatePayload.name);
        expect(updatedUser.address, 'Updated address should reflect submitted change').toEqual(updatePayload.address);
        expect(updatedUser.phone, 'Updated phone should reflect submitted change').toBe(updatePayload.phone);
    });
});
