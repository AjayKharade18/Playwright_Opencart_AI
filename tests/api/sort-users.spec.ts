/**
 * Test Case: Sort Users
 *
 * Tags: @master @regression @api
 *
 * Steps:
 * 1) Send GET requests to GET_USERS_SORTED with asc and desc orders
 * 2) Verify status 200 and expected user ID ordering for both requests
 */

import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routes';

dotenv.config();

interface User {
    id: number;
}

test.describe('Users API Tests', () => {
    const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;

    test('GET - Sort Users Ascending @master @regression @api', async ({ request }) => {
        const endpoint = Routes.GET_USERS_SORTED.replace('{order}', 'asc');
        const response = await request.get(`${BASE_URL}${endpoint}`);

        expect(response.status(), 'Expected HTTP 200 for ascending user sort').toBe(200);

        const users = (await response.json()) as User[];
        const userIds = users.map((user) => user.id);

        expect(userIds.length, 'Ascending users list should not be empty').toBeGreaterThan(0);
        expect(userIds, 'User IDs should follow ascending order').toEqual([...userIds].sort((a, b) => a - b));
    });

    test('GET - Sort Users Descending @master @regression @api', async ({ request }) => {
        const endpoint = Routes.GET_USERS_SORTED.replace('{order}', 'desc');
        const response = await request.get(`${BASE_URL}${endpoint}`);

        expect(response.status(), 'Expected HTTP 200 for descending user sort').toBe(200);

        const users = (await response.json()) as User[];
        const userIds = users.map((user) => user.id);

        expect(userIds.length, 'Descending users list should not be empty').toBeGreaterThan(0);
        expect(userIds, 'User IDs should follow descending order').toEqual([...userIds].sort((a, b) => b - a));
    });
});
