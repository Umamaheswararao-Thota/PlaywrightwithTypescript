# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: APi_GraphQL.spec.ts >> Should give different login responses
- Location: tests\APi_GraphQL.spec.ts:116:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByRole('button', { name: 'Log In' })

```

# Page snapshot

```yaml
- generic [ref=e1]:
  - img "logo" [ref=e4]
  - main [ref=e5]:
    - generic [ref=e6]:
      - heading "Sign in to Jenkins" [level=1] [ref=e7]
      - generic [ref=e8]:
        - generic [ref=e9]:
          - generic [ref=e10]: Username
          - textbox "Username" [active] [ref=e11]
        - generic [ref=e12]:
          - generic [ref=e13]: Password
          - textbox "Password" [ref=e14]
        - generic [ref=e15]:
          - checkbox "Keep me signed in" [ref=e16]
          - generic [ref=e17] [cursor=pointer]: Keep me signed in
        - button "Sign in" [ref=e18] [cursor=pointer]
```

# Test source

```ts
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
  90  |    await page.goto('/posts');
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
  115 | // different login responses for correct and incorrect credentials
  116 | test('Should give different login responses', async ({ page }) => {
  117 |   // We tell Playwright to stop any request to our login page.
  118 |   await page.route('**/api/login', async route => {
  119 |     // We get the information that was sent from the form.
  120 |     const postData = route.request().postDataJSON();
  121 |     // IF the username and password are correct...
  122 |     if (postData.username === 'testuser' && postData.password === 'password123') {
  123 |       // ...THEN we tell the page the login was successful.
  124 |       await route.fulfill({
  125 |         status: 200,
  126 |         contentType: 'application/json',
  127 |         body: JSON.stringify({ message: 'Login successful!' })
  128 |       });
  129 |     } else {
  130 |       // ...OTHERWISE, we tell the page the password was wrong.
  131 |       await route.fulfill({
  132 |         status: 401,
  133 |         contentType: 'application/json',
  134 |         body: JSON.stringify({ message: 'Invalid credentials.' })
  135 |       });
  136 |     }
  137 |   });
  138 | 
  139 |   // 1. Navigate to our local login form.
  140 |   await page.goto('http://127.0.0.1:8081/iFrame demo main.html');
  141 | 
  142 |   // 2. Click the login button, which sends our mock request.
> 143 |   await page.getByRole('button', { name: 'Log In' }).click();
      |                                                      ^ Error: locator.click: Test timeout of 30000ms exceeded.
  144 | 
  145 |   // 3. Check for the "Login successful!" message on the page.
  146 |   await expect(page.locator('#message')).toHaveText('Login successful!');
  147 |   await expect(page.locator('#message')).toHaveCSS('color', 'rgb(0, 128, 0)');
  148 | });
  149 | 
  150 | // showing an error message for an incorrect login
  151 | test('Should show an error message for an incorrect login', async ({ page }) => {
  152 |   await page.route('**/api/login', async route => {
  153 |     await route.fulfill({
  154 |       status: 401,
  155 |       contentType: 'application/json',
  156 |       body: JSON.stringify({ message: 'Invalid credentials.' })
  157 |     });
  158 |   });
  159 | 
  160 |   await page.goto('http://127.0.0.1:8081/iFrame demo main.html');
  161 |   await page.locator('#username').fill('wronguser');
  162 |   await page.locator('#password').fill('wrongpassword');
  163 |   await page.getByRole('button', { name: 'Log In' }).click();
  164 | 
  165 |   await expect(page.locator('#message')).toHaveText('Invalid credentials.');
  166 |   await expect(page.locator('#message')).toHaveCSS('color', 'rgb(255, 0, 0)');
  167 | });
  168 | 
  169 | // simulating a slow network response and showing a loading message
  170 | test('Should show a loading message for a slow network', async ({ page }) => {
  171 |   await page.route('**/api/v1/fruits', async route => {
  172 |     await new Promise(resolve => setTimeout(resolve, 3000));
  173 |     await route.fulfill({
  174 |       status: 200,
  175 |       contentType: 'application/json',
  176 |       body: JSON.stringify([
  177 |         { id: 71, name: 'Playwright' },
  178 |         { id: 72, name: 'Selenium' },
  179 |       ]),
  180 |     });
  181 |   });
  182 |   
  183 |   await page.goto('https://demo.playwright.dev/api-mocking');
  184 |   
  185 |   // This is the most reliable assertion. Wait for the data to appear.
  186 |   await expect(page.getByText('Playwright')).toBeVisible();
  187 | 
  188 |   // Then, confirm the loading message is gone.
  189 |   await expect(page.getByText('Loading...')).toBeHidden();
  190 | });
  191 | 
  192 | // Mutations: Mutations are handled similarly, changing the data on the server by sending a mutation 
  193 | // string in the request body. 
  194 | 
  195 | // 2. Mocking GraphQL Traffic:
  196 | /* You can intercept frontend GraphQL calls to test UI behavior without a backend. Since all requests 
  197 | often go to the same /graphql URL, you must differentiate them by inspecting the operationName or the query 
  198 | string in the request body. 
  199 |  */
  200 | // Mocking
  201 | test('Using API Mock multi data', async ({ page }) => {
  202 |   // page.route() - intercept network requests and control them
  203 |   await page.route('**/graphql', async (route) => {
  204 |     const requestBody = route.request().postDataJSON();
  205 |     // Differentiate based on the operation name
  206 |     if (requestBody.operationName === 'GetUsers') {
  207 |       await route.fulfill({
  208 |         status: 200,
  209 |         contentType: 'application/json',
  210 |         body: JSON.stringify({
  211 |           data: { users: [{ id: 1, name: 'Mocked User' }] }
  212 |         })
  213 |       });
  214 |     } else {
  215 |       await route.continue();
  216 |     }
  217 |   });
  218 | 
  219 | });
  220 | 
  221 | // 3. Type Safety with Playwright-GraphQL:
  222 | //For larger projects, manually writing query strings can be error-prone. Libraries like playwright-graphql
  223 | // automate this by generating a type-safe client from your schema.
  224 | 
  225 | /*  Auto-generation: It uses a CLI to fetch your schema and generate TypeScript types and a client utility.
  226 |  Benefits: Provides autocomplete for operations, removes the need for raw strings, and includes built-in
  227 |  GraphQL Coverage Reporting to track which operations are tested.
  228 |  */
  229 | // 4. Best Practices:
  230 | /* Centralize API Helpers: Create a utility class or Playwright fixture to wrap standard GraphQL calls,
  231 |  making tests more readable and easier to maintain.
  232 |  Handle Headers: Always include required headers like Authorization or Content-Type: application/json
  233 |   in your request configuration.
  234 |  Wait for Responses: Use custom utilities to track in-flight GraphQL requests to prevent flaky tests 
  235 |  that occur when the UI asserts data before the request completes.  */
```