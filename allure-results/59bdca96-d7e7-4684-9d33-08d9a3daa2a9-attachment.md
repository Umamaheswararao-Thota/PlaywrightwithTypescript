# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: API_GraphQL.spec.ts >> Mocking GraphQL CRUD Operations
- Location: tests\API_GraphQL.spec.ts:39:1

# Error details

```
Error: page.goto: Protocol error (Page.navigate): Cannot navigate to invalid URL
Call log:
  - navigating to "/posts", waiting until "load"

```

# Test source

```ts
  1   | // GraphQL_Json API 
  2   | 
  3   | // What is GraphQL?
  4   | /* GraphQL is a query language for APIs and a runtime for executing those queries, developed by Facebook
  5   | (Meta) in 2012 and open-sourced in 2015. Think of it as a smarter, more flexible way to talk to a server compared
  6   | to traditional REST APIs.
  7   | Simple Analogy: Imagine going to a restaurant with a REST menu — you order "Meal A" and get everything in the
  8   | combo whether you want it or not. With GraphQL, you tell the chef exactly what you want: "Give me the burger, but
  9   | skip the fries, and add extra sauce." You get precisely what you asked for — nothing more, nothing less. */
  10  | 
  11  | // Why is GraphQL Used in Real-World Projects?
  12  | /* n Over-fetching problem solved: REST APIs return too much data. GraphQL lets you request exactly the
  13  | fields you need.
  14  | n Under-fetching problem solved: REST often requires multiple API calls to get related data. 
  15  | GraphQL can fetch it all in one request.
  16  | n Single endpoint: Instead of /users, /posts, /comments — GraphQL uses one endpoint: /graphql
  17  | n Strongly typed schema: Acts as a contract between frontend and backend teams.
  18  | n Self-documenting: The schema itself tells developers what operations are available. */
  19  | // Where Used  Why
  20  | /* Facebook, GitHub, Twitter, Shopify, Netflix -> Production APIs at massive scale
  21  | Mobile applications -> Reduce data usage on slow networks
  22  | Microservices aggregation -> One GraphQL gateway in front of many REST/gRPC services
  23  | QA & Test Automation -> Single POST endpoint makes testing structured and repeatable. */
  24  | 
  25  | /* Mentor Tip: GitHub migrated their public API from REST v3 to GraphQL v4 because REST caused clients to make
  26  | 6-10 calls just to render a single page. With GraphQL, it dropped to 1. */
  27  | 
  28  | // Example GraphQL
  29  | //Playwright provides built-in support for testing and mocking GraphQL APIs in TypeScript by leveraging 
  30  | // its core request fixture and network interception capabilities. 
  31  | 
  32  | // 1. Sending GraphQL Requests:
  33  | // Because GraphQL typically uses a single POST endpoint, you can use Playwright’s request.post() method 
  34  | // to send queries and mutations. 
  35  | // Query Example: Define your GraphQL query as a string and pass it within the data object. 
  36  | 
  37  | import { test, expect } from '@playwright/test';
  38  | // GraphQL Mocking CRUD Operations
  39  | test('Mocking GraphQL CRUD Operations', async ({ page }) => {
  40  |   // 1. Intercept all POST requests to the GraphQL endpoint
  41  |   await page.route('**/graphql', async (route) => {
  42  |     const request = route.request();
  43  |     const payload = request.postDataJSON();
  44  |     const operationName = payload.operationName;
  45  |     // Simulate "GET" (GraphQL Query)
  46  |     if (operationName === 'GetPost') {
  47  |       return route.fulfill({
  48  |         status: 200,
  49  |         contentType: 'application/json',
  50  |         body: JSON.stringify({
  51  |           data: { post: { id: '1', title: 'Mocked Get' } }
  52  |         })
  53  |       });
  54  |     }
  55  | 
  56  |     // Simulate "POST" (GraphQL Mutation - Create)
  57  |     if (operationName === 'CreatePost') {
  58  |       return route.fulfill({
  59  |         status: 200,
  60  |         body: JSON.stringify({
  61  |           data: { createPost: { id: '2', title: payload.variables.title } }
  62  |         })
  63  |       });
  64  |     }
  65  | 
  66  |     // Simulate "PUT/PATCH" (GraphQL Mutation - Update)
  67  |     if (operationName === 'UpdatePost') {
  68  |       return route.fulfill({
  69  |         status: 200,
  70  |         body: JSON.stringify({
  71  |           data: { updatePost: { id: payload.variables.id, title: 'Updated Title' } }
  72  |         })
  73  |       });
  74  |     }
  75  | 
  76  |     // Simulate "DELETE" (GraphQL Mutation - Delete)
  77  |     if (operationName === 'DeletePost') {
  78  |       return route.fulfill({
  79  |         status: 200,
  80  |         body: JSON.stringify({
  81  |           data: { deletePost: { success: true } }
  82  |         })
  83  |       });
  84  |     }
  85  | 
  86  |     // Fallback: continue the actual request if no mock matches
  87  |     return route.continue();
  88  |   });
  89  | 
> 90  |   await page.goto('/posts');
      |              ^ Error: page.goto: Protocol error (Page.navigate): Cannot navigate to invalid URL
  91  |   // Perform your test actions and assertions here...
  92  | });
  93  | 
  94  | // POST
  95  | test('fetch user data via graphql', async ({ request }) => {
  96  |   const response = await request.post('https://example.com', {
  97  |     data: {
  98  |       query: `
  99  |         query GetUser($id: ID!) {
  100 |           user(id: $id) {
  101 |             id
  102 |             username
  103 |           }
  104 |         }
  105 |       `,
  106 |       variables: { id: "1" }
  107 |     }
  108 |   });
  109 | 
  110 |   const body = await response.json();
  111 |   expect(response.ok()).toBeTruthy();
  112 |   expect(body.data.user.username).toBe('johndoe');
  113 | });
  114 | 
  115 | // Mutations: Mutations are handled similarly, changing the data on the server by sending a mutation 
  116 | // string in the request body. 
  117 | 
  118 | // 2. Mocking GraphQL Traffic:
  119 | /* You can intercept frontend GraphQL calls to test UI behavior without a backend. Since all requests 
  120 | often go to the same /graphql URL, you must differentiate them by inspecting the operationName or the query 
  121 | string in the request body. 
  122 |  */
  123 | // Mocking
  124 | test('Using API Mock multi data', async ({ page }) => {
  125 |   // page.route() - intercept network requests and control them
  126 |   await page.route('**/graphql', async (route) => {
  127 |     const requestBody = route.request().postDataJSON();
  128 |     // Differentiate based on the operation name
  129 |     if (requestBody.operationName === 'GetUsers') {
  130 |       await route.fulfill({
  131 |         status: 200,
  132 |         contentType: 'application/json',
  133 |         body: JSON.stringify({
  134 |           data: { users: [{ id: 1, name: 'Mocked User' }] }
  135 |         })
  136 |       });
  137 |     } else {
  138 |       await route.continue();
  139 |     }
  140 |   });
  141 | 
  142 | });
  143 | 
  144 | // 3. Type Safety with Playwright-GraphQL:
  145 | //For larger projects, manually writing query strings can be error-prone. Libraries like playwright-graphql
  146 | // automate this by generating a type-safe client from your schema.
  147 | 
  148 | /*  Auto-generation: It uses a CLI to fetch your schema and generate TypeScript types and a client utility.
  149 |  Benefits: Provides autocomplete for operations, removes the need for raw strings, and includes built-in
  150 |  GraphQL Coverage Reporting to track which operations are tested.
  151 |  */
  152 | // 4. Best Practices:
  153 | /* Centralize API Helpers: Create a utility class or Playwright fixture to wrap standard GraphQL calls,
  154 |  making tests more readable and easier to maintain.
  155 |  Handle Headers: Always include required headers like Authorization or Content-Type: application/json
  156 |   in your request configuration.
  157 |  Wait for Responses: Use custom utilities to track in-flight GraphQL requests to prevent flaky tests 
  158 |  that occur when the UI asserts data before the request completes.  */
```