// API Mocking - playwrite--> route--> Mocking(Fake response)
// Browser-> API Request-> Playwright intercept-> Fake response(mock)-> Behaviour API
// page.route() - intercept network requests and control them
// route() - security guard - decision, allow, 1st lane,
// Block, keep his vehicle
// Mock API - route.fulfill()
// let it go - route.continue()
// block request - route.abort()
// modify the response - route.fetch() + fullfill()
// Wiremock, Mockoon

import { test, expect } from '@playwright/test';
import { error } from 'node:console';
import { json } from 'node:stream/consumers';

// Sol-1: Basic API Mocking
test('Using Basic API Mock', async ({ page }) => {
    // page.route() - intercept network requests and control them
    await page.route('**/api/users', async (route) => {
        //GET - /api/users
        //POST - /api/users
        //PUT - /api/users
        const mockResponse = [
            {
                id: 1, name: 'Mock User'
            },
        ];
        await route.fulfill({
            status: 200,
            contentType: 'application/json', // text/html
            body: JSON.stringify(mockResponse), //'<h1>Mock Page,/<h1>',
            // Stringify - JS Object - JSON String
            //id:1, name: 'Mock user' -> "id": 1, "name" : "Mock user"
            //medicine  - JSON.stringify - package into courier box
            // route.fullfill -- sending courier

        })

    });

});

// Sol-2: Basic API Mocking
test('Using API Mock multi data', async ({ page }) => {
    // page.route() - intercept network requests and control them
    await page.route('**/api/users', async (route) => {
        //GET - /api/users
        //POST - /api/users
        //PUT - /api/users
        const mockdata =
        {
            posts: [
                { id: 1, name: 'Mock Post1' },
                { id: 2, name: 'Mock Post2' },
            ]
        }
        await route.fulfill({
            status: 200,
            contentType: 'application/json', // text/html
            body: JSON.stringify(mockdata), //'<h1>Mock Page,/<h1>',

        })

    });

});

// Sol-3: Basic API Mocking
test('Using API Mock 500,502,503,504 error', async ({ page }) => {
    // page.route() - intercept network requests and control them
    await page.route('**/api/users', async (route) => {
        //GET - /api/users
        //POST - /api/users
        //PUT - /api/users
        await route.fulfill({
            status: 500,
            contentType: 'application/json', // text/html
            body: JSON.stringify({ error: 'Internal server error' }), //'<h1>Mock Page,/<h1>',

        })

    });

});



















































