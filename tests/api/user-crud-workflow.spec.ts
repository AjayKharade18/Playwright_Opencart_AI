/**
 * Test Case: User CRUD Workflow
 *
 * Tags: @master @end-to-end @regression @api
 *
 * Steps:
 * 1) Create user using CREATE_USER and extract ID
 * 2) Update the created user using UPDATE_USER
 * 3) Delete the created user using DELETE_USER
 */

import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routes';
import { RandomDataUtil } from '../../utils/dataGenerator';

dotenv.config();

interface CreatedUserResponse {
    id: number;
}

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

test.describe('End-to-End API CRUD Workflows', () => {
    const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;

    test('E2E - User CRUD Workflow @master @end-to-end @regression @api', async ({ request }) => {
        const createPayload = RandomDataUtil.generateUserPayload();
        const updatePayload = RandomDataUtil.generateUserUpdatePayload();
        let createdUserId = 0;

        await test.step('1) Create a new user', async () => {
            const createResponse = await request.post(`${BASE_URL}${Routes.CREATE_USER}`, {
                data: createPayload,
            });

            expect(createResponse.status(), 'Expected HTTP 201 when creating a user').toBe(201);

            const createdUser = (await createResponse.json()) as CreatedUserResponse;
            expect(typeof createdUser.id, 'Created user ID should be numeric').toBe('number');
            expect(createdUser.id, 'Created user ID should be positive').toBeGreaterThan(0);

            createdUserId = createdUser.id;
        });

        await test.step('2) Update the created user using extracted ID', async () => {
            const updateEndpoint = Routes.UPDATE_USER.replace('{id}', String(createdUserId));
            const updateResponse = await request.put(`${BASE_URL}${updateEndpoint}`, {
                data: updatePayload,
            });

            expect(updateResponse.status(), `Expected HTTP 200 updating user ${createdUserId}`).toBe(200);

            const updatedUser = (await updateResponse.json()) as UpdatedUserResponse;
            expect(updatedUser.email, 'Updated email should reflect payload').toBe(updatePayload.email);
            expect(updatedUser.username, 'Updated username should reflect payload').toBe(updatePayload.username);
            expect(updatedUser.name, 'Updated name should reflect payload').toEqual(updatePayload.name);
            expect(updatedUser.address, 'Updated address should reflect payload').toEqual(updatePayload.address);
            expect(updatedUser.phone, 'Updated phone should reflect payload').toBe(updatePayload.phone);
        });

        await test.step('3) Delete the created user using extracted ID', async () => {
            const deleteEndpoint = Routes.DELETE_USER.replace('{id}', String(createdUserId));
            const deleteResponse = await request.delete(`${BASE_URL}${deleteEndpoint}`);

            expect(deleteResponse.status(), `Expected HTTP 200 deleting user ${createdUserId}`).toBe(200);
        });
    });
});
