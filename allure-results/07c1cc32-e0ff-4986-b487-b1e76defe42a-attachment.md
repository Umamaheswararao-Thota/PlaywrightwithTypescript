# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: APiautomation.spec.ts >> General fetch request
- Location: tests\APiautomation.spec.ts:180:1

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 201
Received: 405
```

# Test source

```ts
  92  |    expect(response.ok()).toBeTruthy();
  93  |    const resp = await response.json();
  94  |    expect(resp.title).toBe('Patched title');
  95  |    console.log(resp);
  96  | 
  97  | });
  98  | 
  99  | // PUT Request
  100 | test('Using PUT Request', async ({ request }) => {
  101 | 
  102 |    // PUT request 
  103 |    const response = await request.put('https://jsonplaceholder.typicode.com/posts/1', {
  104 | 
  105 |       data:
  106 |       {
  107 |          id: 1,
  108 |          title: 'Updated title',
  109 |          body: 'Updated body',
  110 |          userId: 1,
  111 |       }
  112 | 
  113 |    });
  114 | 
  115 |    // Assertions
  116 |    expect(response.ok()).toBeTruthy();
  117 |    const resp = await response.json();
  118 |    expect(resp.title).toBe('Updated title');
  119 |    console.log(resp);
  120 | 
  121 | });
  122 | 
  123 | // PUT Requests with multiple requests
  124 | test('Using PUT Multiple Requests', async ({ request }) => {
  125 | 
  126 |   const ids = [1, 2, 3];
  127 | 
  128 |   for (const id of ids) {
  129 | 
  130 |     const payload = {
  131 |       id: id,
  132 |       title: `Updated title ${id}`,
  133 |       body: `Updated Body ${id}`,
  134 |       userId: 1,
  135 |     };
  136 | 
  137 |     const response = await request.put(`https://jsonplaceholder.typicode.com/posts/${id}`,
  138 |       {
  139 |         data: payload,
  140 |       }
  141 |     );
  142 | 
  143 |     // Assertions
  144 |     expect(response.ok()).toBeTruthy();
  145 |     const resp = await response.json();
  146 |     expect(resp.id).toBe(id); // id
  147 |     expect(resp.title).toBe(`Updated title ${id}`); // title
  148 |     expect(resp.body).toBe(`Updated Body ${id}`); // body
  149 |     expect(resp.userId).toBe(1); // userId
  150 |     console.log(resp);
  151 |   }
  152 | });
  153 | 
  154 |  /* In Pw,'request.head()' & 'request.fetch()' are methods used within an APIRequestContext 
  155 |  to perform server-side HTTP requests. These methods allow you to interact with APIs directly 
  156 |  without needing a browser. */
  157 |  //1. request.head()
  158 | /* The head(): method sends an HTTP HEAD request. 
  159 | It is identical to a GET request except that the server must not return a message body. 
  160 | This is useful for:
  161 | 1.Checking if a resource exists.
  162 | 2.Retrieving metadata(headers)like Content-Length/Last-Modified without downloading the entire File. */
  163 | test('Check resource metadata', async ({ request }) => {
  164 |   const response = await request.head('https://example.com');
  165 |   // Verify status is 200 OK
  166 |   expect(response.ok()).toBeTruthy();
  167 |   // Access headers without a body
  168 |   console.log(response.headers());
  169 | });
  170 | 
  171 | //2. request.fetch():
  172 | /* The fetch(): method is the most versatile way to make requests. 
  173 | Unlike shorthand methods like get() or post(), --> 'fetch()' allows you to manually specify 
  174 | the HTTP method (GET,POST,PUT,DELETE,etc.) as an option. */
  175 | // Key Features:
  176 | /* Method flexibility: Can perform any HTTP verb.
  177 | Customization: Easily pass headers, query params, and request data.
  178 | Context sharing: It automatically includes cookies and credentials if the request object was 
  179 |                  created from a specific BrowserContext. */
  180 | test('General fetch request', async ({ request }) => {
  181 |   const response = await request.fetch('https://example.com', {
  182 |     method: 'POST',
  183 |     data: {
  184 |       name: 'New Item',
  185 |       price: 100
  186 |     },
  187 |     headers: {
  188 |       'Content-Type': 'application/json'
  189 |     }
  190 |   });
  191 | 
> 192 |   expect(response.status()).toBe(201);
      |                             ^ Error: expect(received).toBe(expected) // Object.is equality
  193 | });
  194 | 
  195 | 
  196 | 
  197 | 
  198 | 
  199 | 
  200 | 
  201 | 
  202 | 
  203 | 
  204 | 
  205 | 
  206 | 
  207 | 
  208 | 
  209 | 
  210 | 
  211 | 
  212 | 
  213 | 
  214 | 
  215 | 
  216 | 
  217 | 
  218 | 
  219 | 
  220 | 
  221 | 
  222 | 
  223 | 
  224 | 
  225 | // put multiple requests
  226 | // To improve performance, use Promise.all() to fire multiple requests simultaneously. 
  227 | // This is ideal when the requests are independent
  228 | test('parallel PUT requests', async ({ request }) => {
  229 |    const urls = [
  230 |       'https://example.com',
  231 |       'https://example.com',
  232 |       'https://example.com'
  233 |    ];
  234 | 
  235 |    // Map URLs to PUT request promises
  236 |    const putRequests = urls.map((url, index) =>
  237 |       request.put(url, {
  238 |          data: { name: `Bulk Update ${index + 1}` }
  239 |       })
  240 |    );
  241 | 
  242 |    // Wait for all requests to complete
  243 |    const responses = await Promise.all(putRequests);
  244 | 
  245 |    // Validate all responses
  246 |    for (const response of responses) {
  247 |       expect(response.ok()).toBeTruthy();
  248 |    }
  249 |    
  250 | });
  251 | 
  252 | // put multiple requests using bear token authentication
  253 | test('Multiple PUT requests', async () => {
  254 |   const apiContext = await request.newContext({
  255 |     baseURL: 'https://api.example.com',
  256 |     extraHTTPHeaders: {
  257 |       Authorization: 'Bearer YOUR_TOKEN',
  258 |       'Content-Type': 'application/json',
  259 |     },
  260 |   });
  261 | 
  262 |   const payloads = [
  263 |     { id: 1, name: 'User One' },
  264 |     { id: 2, name: 'User Two' },
  265 |     { id: 3, name: 'User Three' },
  266 |   ];
  267 | 
  268 |   const responses = await Promise.all(
  269 |     payloads.map((payload) =>
  270 |       apiContext.put(`/users/${payload.id}`, {
  271 |         data: {
  272 |           name: payload.name,
  273 |         },
  274 |       })
  275 |     )
  276 |   );
  277 | 
  278 |   // Validate responses
  279 |   for (const response of responses) {
  280 |     expect(response.ok()).toBeTruthy();
  281 |     const body = await response.json();
  282 |     console.log(body);
  283 |   }
  284 | 
  285 |     await apiContext.dispose();
  286 | });
  287 | 
  288 |  // Best Practice:
  289 |  // 1. Use Promise.all() for independent API calls.
  290 |  // 2. Use sequential await loops when requests depend on previous responses.
  291 |  // 3. Reuse a single APIRequestContext instead of creating one per request.
  292 |  // 4. Add throttling if the API has rate limits.
```