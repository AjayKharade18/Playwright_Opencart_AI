/**
 * Test Case: Get Carts by Date Range
 *
 * Tags: @master @regression @api
 *
 * Steps:
 * 1) Send GET request to GET_CARTS_BY_DATE_RANGE with valid start and end dates
 * 2) Verify status 200 and returned cart dates fall within range
 */

import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routes';

dotenv.config();

interface Cart {
    id: number;
    date: string;
}

test.describe('Carts API Tests', () => {
    const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;
    const START_DATE = process.env.START_DATE || '2019-12-10';
    const END_DATE = process.env.END_DATE || '2020-10-10';

    test('GET - Carts by Date Range @master @regression @api', async ({ request }) => {
        const endpoint = Routes.GET_CARTS_BY_DATE_RANGE
            .replace('{startdate}', START_DATE)
            .replace('{enddate}', END_DATE);
        const response = await request.get(`${BASE_URL}${endpoint}`);

        expect(response.status(), `Expected HTTP 200 for date range ${START_DATE}..${END_DATE}`).toBe(200);

        const carts = (await response.json()) as Cart[];
        const rangeStart = Date.parse(`${START_DATE}T00:00:00.000Z`);
        const rangeEnd = Date.parse(`${END_DATE}T23:59:59.999Z`);

        expect(Array.isArray(carts), 'Date-filtered carts response should be an array').toBeTruthy();
        expect(carts.length, 'Expected at least one cart within the requested date range').toBeGreaterThan(0);

        for (const cart of carts) {
            const cartTimestamp = Date.parse(cart.date);
            expect(Number.isNaN(cartTimestamp), `Cart ${cart.id} date "${cart.date}" should be valid`).toBeFalsy();
            expect(
                cartTimestamp >= rangeStart && cartTimestamp <= rangeEnd,
                `Cart ${cart.id} date ${cart.date} should fall within ${START_DATE} to ${END_DATE}`
            ).toBeTruthy();
        }
    });
});
