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

// API - Questions and Answers
// import { test, expect } from '@playwright/test';

// What are the key best practices for a scalable 'API automation framework' with Playwright?
// Answer:
   /* 1) API Object Model for encapsulation. 
    2) Shared typed fixtures.
    3) Centralized config (baseURL, auth) in playwright.config.ts. 
    4) Schema validation with Zod. 
    5) Worker-scoped data factories for parallel safety. 
    6) Global setup for auth tokens. 
    7) Separate projects for API vs UI. 
    8) Allure or HTML reports in CI. 
    9) Contract tests alongside E2E. 
    10) Tag-based test selection (@smoke, @regression).
     */
    
// Sol 00: API Request Best Practices
test('API request best practices', async ({ request }) => {
    /*
    * Best Practices:
    * 1. Use request fixture for API tests
    * 2. Check response status
    * 3. Validate response body
    * 4. Handle errors gracefully
    * 5. Use appropriate HTTP methods
    */
    const response = await request.get('https://jsonplaceholder.typicode.com/posts/1');
    expect(response.ok()).toBeTruthy();
});

// Q1. How will you perform a basic GET request and validate response?
// Solution 1: Basic GET Request (Just code)
// 'request' is a Playwright fixture Used to make API calls (no browser needed)
test('basic GET request', async ({ request }) => {
    // Sends GET request to API endpoint
    const response = await request.get('https://jsonplaceholder.typicode.com/posts/1');
    // Checks if response is successful (status 2xx)
    expect(response.ok()).toBeTruthy();
    // Validates exact HTTP status code
    expect(response.status()).toBe(200);
    // Converts response body into JSON
    const data = await response.json();
    //Validates response content 
    expect(data.id).toBe(1);

});

// Q2. How will you send query parameters in a GET request?
// Solution 2: GET with Query Parameters
test('GET with query parameters', async ({ request }) => {
    const response = await request.get('https://jsonplaceholder.typicode.com/posts', {
        params: {
            userId: 1,
        },
    });
    expect(response.ok()).toBeTruthy();
    const posts = await response.json();
    expect(posts.length).toBeGreaterThan(0);
});

// Q7. How will you send custom headers in API request?
// Solution 7: Request with Headers
test('request with headers', async ({ request }) => {
    const response = await request.get('https://jsonplaceholder.typicode.com/posts/1', {
        headers: {
            'Accept': 'application/json',
            'X-Custom-Header': 'custom-value',
        },
    });
    expect(response.ok()).toBeTruthy();
});

// Q8. How will you configure timeout for API request?
// Solution 8: Request with Timeout
test('request with timeout', async ({ request }) => {
    const response = await request.get('https://jsonplaceholder.typicode.com/posts/1', {timeout: 30000});
    expect(response.ok()).toBeTruthy();
});

// Q9. How will you validate response headers?
// Solution 9: Response Headers
test('response headers', async ({ request }) => {
    const response = await request.get('https://jsonplaceholder.typicode.com/posts/1');
    const headers = response.headers();
    expect(headers['content-type']).toContain('application/json');
});

// Q10. How will you handle different response body types (JSON & Text)?
// Solution 10: Response Body Types
test('response body types', async ({ request }) => {
    const response = await request.get('https://jsonplaceholder.typicode.com/posts/1');
    // JSON Response
    const json = await response.json();
    expect(json.id).toBe(1);
    // Text Response
    const responseText = await request.get('https://jsonplaceholder.typicode.com/posts/1');
    const text = await responseText.text();
    expect(text).toContain('id');
});

















































