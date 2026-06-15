// GraphQL_Json API 

// What is GraphQL?
/* GraphQL is a query language for APIs and a runtime for executing those queries, developed by Facebook
(Meta) in 2012 and open-sourced in 2015. Think of it as a smarter, more flexible way to talk to a server compared
to traditional REST APIs.
*/
// Why is GraphQL Used in Real-World Projects?
/* n Over-fetching problem solved: REST APIs return too much data. GraphQL lets you request exactly the
    fields you need.
n Under-fetching problem solved: REST often requires multiple API calls to get related data. 
GraphQL can fetch it all in one request.
n Single endpoint: Instead of /users, /posts, /comments — GraphQL uses one endpoint: /graphql
n Strongly typed schema: Acts as a contract between frontend and backend teams.
n Self-documenting: The schema itself tells developers what operations are available. */

/* Mentor Tip: GitHub migrated their public API from REST v3 to GraphQL v4 because REST caused clients
 to make 6-10 calls just to render a single page. With GraphQL, it dropped to 1. */

// Example GraphQL:
//Playwright provides built-in support for testing and mocking GraphQL APIs in TypeScript by leveraging 
// its core request fixture and network interception capabilities. 

// 1. Sending GraphQL Requests:
// Because GraphQL typically uses a single POST endpoint, you can use Playwright’s request.post() method 
// to send queries and mutations. 
// Query Example: Define your GraphQL query as a string and pass it within the data object. 

import { test, expect } from '@playwright/test';
// GraphQL Mocking CRUD Operations
test('Mocking GraphQL CRUD Operations', async ({ page }) => {
  // 1. Intercept all POST requests to the GraphQL endpoint
  await page.route('**/graphql', async (route) => {
    const request = route.request();
    const payload = request.postDataJSON();
    const operationName = payload.operationName;

    // Simulate "GET" (GraphQL Query)
    if (operationName === 'GetPost') {
      return route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          data: { post: { id: '1', title: 'Mocked Get' } }
        })
      });
    }

    // Simulate "POST" (GraphQL Mutation - Create)
    if (operationName === 'CreatePost') {
      return route.fulfill({
        status: 200,
        body: JSON.stringify({
          data: { createPost: { id: '2', title: payload.variables.title } }
        })
      });
    }

    // Simulate "PUT/PATCH" (GraphQL Mutation - Update)
    if (operationName === 'UpdatePost') {
      return route.fulfill({
        status: 200,
        body: JSON.stringify({
          data: { updatePost: { id: payload.variables.id, title: 'Updated Title' } }
        })
      });
    }

    // Simulate "DELETE" (GraphQL Mutation - Delete)
    if (operationName === 'DeletePost') {
      return route.fulfill({
        status: 200,
        body: JSON.stringify({
          data: { deletePost: { success: true } }
        })
      });
    }

    // Fallback: continue the actual request if no mock matches
    return route.continue();
  });

   await page.goto('/posts');
  // Perform your test actions and assertions here...
});

// POST requests to the GraphQL endpoint include a query string and variables in the request body.
test('fetch user data via graphql', async ({ request }) => {
  const response = await request.post('https://example.com', {
    data: {
      query: `query GetUser($id: ID!) {
             user(id: $id) {
               id
              username
          }
        }
      `,
      variables: { id: "1" }
    }
  });

  const body = await response.json();
  expect(response.ok()).toBeTruthy();
  expect(body.data.user.username).toBe('johndoe');
});

// different login responses for correct and incorrect credentials
test('Should give different login responses', async ({ page }) => {
  // We tell Playwright to stop any request to our login page.
  await page.route('**/api/login', async route => {
    // We get the information that was sent from the form.
    const postData = route.request().postDataJSON();
    // IF the username and password are correct...
    if (postData.username === 'testuser' && postData.password === 'password123') {
      // ...THEN we tell the page the login was successful.
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ message: 'Login successful!' })
      });
    } else {
      // ...OTHERWISE, we tell the page the password was wrong.
      await route.fulfill({
        status: 401,
        contentType: 'application/json',
        body: JSON.stringify({ message: 'Invalid credentials.' })
      });
    }
  });

  // 1. Navigate to our local login form.
  await page.goto('http://127.0.0.1:8081/iFrame demo main.html');

  // 2. Click the login button, which sends our mock request.
  await page.getByRole('button', { name: 'Log In' }).click();

  // 3. Check for the "Login successful!" message on the page.
  await expect(page.locator('#message')).toHaveText('Login successful!');
  await expect(page.locator('#message')).toHaveCSS('color', 'rgb(0, 128, 0)');
});

// showing an error message for an incorrect login
test('Should show an error message for an incorrect login', async ({ page }) => {
  await page.route('**/api/login', async route => {
    await route.fulfill({
      status: 401,
      contentType: 'application/json',
      body: JSON.stringify({ message: 'Invalid credentials.' })
    });
  });

  await page.goto('http://127.0.0.1:8081/iFrame demo main.html');
  await page.locator('#username').fill('wronguser');
  await page.locator('#password').fill('wrongpassword');
  await page.getByRole('button', { name: 'Log In' }).click();
  await expect(page.locator('#message')).toHaveText('Invalid credentials.');
  await expect(page.locator('#message')).toHaveCSS('color', 'rgb(255, 0, 0)');
});

// simulating a slow network response and showing a loading message
test('Should show a loading message for a slow network', async ({ page }) => {
  await page.route('**/api/v1/fruits', async route => {
    await new Promise(resolve => setTimeout(resolve, 3000));
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify([
        { id: 71, name: 'Playwright' },
        { id: 72, name: 'Selenium' },
      ]),
    });
  });
  
  await page.goto('https://demo.playwright.dev/api-mocking');
  
  // This is the most reliable assertion. Wait for the data to appear.
  await expect(page.getByText('Playwright')).toBeVisible();

  // Then, confirm the loading message is gone.
  await expect(page.getByText('Loading...')).toBeHidden();
});

// Mutations: Mutations are handled similarly, changing the data on the server by sending a mutation 
// string in the request body. 

// 2. Mocking GraphQL Traffic:
/* You can intercept frontend GraphQL calls to test UI behavior without a backend. Since all requests 
often go to the same /graphql URL, you must differentiate them by inspecting the operationName or the query 
string in the request body. 
 */
// Mocking
test('Using API Mock multi data', async ({ page }) => {
  // page.route() - intercept network requests and control them
  await page.route('**/graphql', async (route) => {
    const requestBody = route.request().postDataJSON();
    // Differentiate based on the operation name
    if (requestBody.operationName === 'GetUsers') {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          data: { users: [{ id: 1, name: 'Mocked User' }] }
        })
      });
    } else {
      await route.continue();
    }
  });

});

// 3. Type Safety with Playwright-GraphQL:
//For larger projects, manually writing query strings can be error-prone. Libraries like playwright-graphql
// automate this by generating a type-safe client from your schema.

// 4. Best Practices:
/* 1.Centralize API Helpers: Create a utility class or Playwright fixture to wrap standard GraphQL calls,
 making tests more readable and easier to maintain.
 Handle Headers: Always include required headers like Authorization or Content-Type: application/json
  in your request configuration.
 Wait for Responses: Use custom utilities to track in-flight GraphQL requests to prevent flaky tests 
 that occur when the UI asserts data before the request completes.  */

 // API Payload details:
/* In an API interaction, the
'payload' refers to the actual data transmitted in the body of an HTTP request or response. 
While metadata like headers and status codes provide context, the payload is the "useful load" 
or core information being exchanged.  */

// 1. JSON Payload Example (Modern Standard) 
/* JSON is the most common format due to its readability and lightweight nature. 
Request (POST to create a user): */

/* {
  "username": "jdoe_99",
  "email": "jane.doe@example.com",
  "profile": {
    "firstName": "Jane",
    "lastName": "Doe"
  },
  "roles": ["admin", "editor"]
} */

// Response (Success confirmation):
/*  {
  "id": "USR-10293",
  "status": "created",
  "createdAt": "2026-04-03T17:14:00Z"
} */

// 2. XML Payload Example (Legacy/Enterprise):
// XML is more verbose and uses tags to structure data

 /* <user>
  <username>jdoe_99</username>
  <email>jane.doe@example.com</email>
  <profile>
    <firstName>Jane</firstName>
    <lastName>Doe</lastName>
  </profile>
</user> */

// 3.Multipart/Form-Data (File Uploads):
// Used when sending both text fields and binary files (like images) in a single request.

/* --BOUNDARY
Content-Disposition: form-data; name="userId"

10293
--BOUNDARY
Content-Disposition: form-data; name="profile_pic"; filename="avatar.jpg"
Content-Type: image/jpeg

[BINARY IMAGE DATA]
--BOUNDARY--
 */

// 4. Payload by HTTP Method 
// The presence of a payload typically depends on the HTTP method used: 

  /* POST: Carries a payload to create a new resource (e.g., user details).
     PUT: Carries a full payload to replace an existing resource.
     PATCH: Carries a partial payload to update specific fields.
     GET: Typically has no request payload; data is instead passed via URL query parameters.
     DELETE: Usually has no payload, though it may occasionally include an ID.  */

// Key Components for Testing:
   // When testing or debugging payloads with tools like Postman or curl, 
   // ensure the following match the API documentation: 

    /* 1. Content-Type Header: Must match the payload format (e.g., application/json).
       2. Required Fields: All mandatory data keys must be present.
       3. Data Types: Values must match expected types (e.g., strings vs. integers). */
// ------------------------------------------------>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
// ----->> Playwright's 'expect.poll()' for API Testing:
 // 'expect.poll' is a Playwright assertion method used to convert synchronous checks into asynchronous 
    // polling ones.It repeatedly executes a function until it returns a value that satisfies the 
    // assertion or hits a timeout. 

/* Core Usage:
Syntax: await expect.poll(callback, options).matcher(expectedValue)
Default Timeout: 5,000ms (5 seconds).
Use Case: Best for verifying data that updates over time without reloading the page, such as
 API responses, background job statuses, or non-DOM values.  */

/* Configuration Options:
You can pass an options object to customize the polling behavior:
message: A custom error message displayed if the assertion fails.
timeout: The total time to poll in milliseconds. Set to 0 to disable the timeout.
intervals: An array of polling intervals(in ms)to wait between attempts (e.g.,[1000, 2000, 5000]). */ 

// TypeScript Example:
// This example polls an API until a background job status reaches "Completed":
// import { test, expect } from '@playwright/test';
test('Verify background job completion', async ({ page }) => {
  await expect.poll(async () => {
    // 1. Fetch data from an API or external source
    const response = await page.request.get('/api/job/123');
    const data = await response.json();
    // 2. Return the value to be checked
    return data.status;
  }, {
    // 3. Optional configuration
    message: 'Job status should eventually be Completed',
    timeout: 15_000,
    intervals: [1000, 2000, 5000],
  }).toBe('Completed'); // 4. Matcher to satisfy
});

// DOM Polling Example: This example polls a DOM element's text content until it matches "Complete":
test('poll for specific UI status text', async ({ page }) => {
  await expect.poll(async () => {
    // Extract the text you want to check
    return await page.locator('.status-label').innerText();
  }).toBe('Complete'); // Retries until the text matches 'Complete'
});

//Key Differences from 'expect.toPass' and 'expect.poll':
// While both retry logic, they serve different purposes: 
 // 1.'expect.poll': Specifically designed to poll a function that returns a value and matches that 
 // single value against a matcher.

 // ----->> Playwright's 'expect.toPass()' for API Testing:
 // 2.'expect.toPass': Retries an entire block of code (containing multiple actions or assertions) until 
 //  it passes without throwing any errors.
 // import { test, expect } from '@playwright/test';
test('wait for lazy loaded items', async ({ page }) => {
  await page.goto('https://example.com');
  // Initial check might fail if items haven't loaded yet
  await expect(async () => {
    const listCount = await page.locator('.list-item').count();
    expect(listCount).toBeGreaterThan(0);
  }).toPass({
    timeout: 10_000, // Retry for up to 10 seconds
    intervals: [500, 1000, 2000], // Custom retry intervals
  });
});

// API Polling Example: use toPass() to poll an API endpoint until it returns a specific status or value
  test('poll API until status is 200', async ({ request }) => {
  await expect(async () => {
    const response = await request.get('https://example.com');
    // If this throws, the block will be retried
    expect(response.status()).toBe(200);
  }).toPass({
    timeout: 30_000, // 30 second total timeout
  });

});

