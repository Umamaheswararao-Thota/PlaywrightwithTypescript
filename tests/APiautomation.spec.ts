// API automation
import { test, expect,request} from '@playwright/test';
// import { title } from 'node:process';

 
// API Request Best Practices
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

// GET Request - to fetch data from server
test('Using GET Request', async ({ request }) => {

   // GET request 
   const response = await request.get('https://jsonplaceholder.typicode.com/posts/1');
   // to view response in terminal
   const data = await response.json();
   console.log(data);
   /* const text = await response.text();
   console.log(text); */
   /* const xml = await response.text();
   console.log(xml); */

   // Assertions
   expect(response.ok()).toBeTruthy();
   expect(response.status()).toBe(200); //status 200
}
)

// DELETE Request - to delete data from server
test('Using DELETE Request', async ({ request }) => {

   // DELETE request 
   const response = await request.delete('https://jsonplaceholder.typicode.com/posts/1');
   // to view response in terminal
   const data = await response.json();
   console.log(data);

   // Assertions
   expect(response.ok()).toBeTruthy();
   expect(response.status()).toBe(200); //status 200

}
)

// POST Request - to create data on the server
test('Using POST Request', async ({ request }) => {

   // POST request 
   const response = await request.post('https://jsonplaceholder.typicode.com/posts', {

      data:
      {
         title: 'Test Post',
         body: 'Test Body',
         userId: 1,
      }

   });
   // Assertions
   expect(response.status()).toBe(201); //status code
   const res = await response.json();
   expect(res.title).toBe('Test Post'); // Assertions
   console.log(res);

})

// PATCH Request - to update data on the server
test('Using PATCH Request', async ({ request }) => {

   // PATCH request 
   const response = await request.patch('https://jsonplaceholder.typicode.com/posts/1', {

      data:
      {
         title: 'Patched title',

      }

   });

   // Assertions
   expect(response.ok()).toBeTruthy();
   const resp = await response.json();
   expect(resp.title).toBe('Patched title');
   console.log(resp);

});

// PUT Request - to update data on the server
test('Using PUT Request', async ({ request }) => {

   // PUT request 
   const response = await request.put('https://jsonplaceholder.typicode.com/posts/1', {

      data:
      {
         id: 1,
         title: 'Updated title',
         body: 'Updated body',
         userId: 1,
      }

   });

   // Assertions
   expect(response.ok()).toBeTruthy();
   const resp = await response.json();
   expect(resp.title).toBe('Updated title');
   console.log(resp);

});

// PUT Requests with multiple requests
test('Using PUT Multiple Requests', async ({ request }) => {

  const ids = [1, 2, 3];

  for (const id of ids) {

    const payload = {
      id: id,
      title: `Updated title ${id}`,
      body: `Updated Body ${id}`,
      userId: 1,
    };

    const response = await request.put(`https://jsonplaceholder.typicode.com/posts/${id}`,
      {
        data: payload,
      }
    );

    // Assertions
    expect(response.ok()).toBeTruthy();
    const resp = await response.json();
    expect(resp.id).toBe(id); // id
    expect(resp.title).toBe(`Updated title ${id}`); // title
    expect(resp.body).toBe(`Updated Body ${id}`); // body
    expect(resp.userId).toBe(1); // userId
    console.log(resp);
  }
});

 /* The 'request.head()' & 'request.fetch()' are methods used within an APIRequestContext 
 to perform server-side HTTP requests. These methods allow you to interact with APIs directly 
 without needing a browser. */

 //1. request.head()
 // The head(): method sends an HTTP HEAD request. 
 /*It is identical to a GET request except that the server must not return a message body. 
  This is useful for:
1.Checking if a resource exists.
2.Retrieving metadata(headers)like Content-Length/Last-Modified without downloading the entire File. */
test('Check resource metadata', async ({ request }) => {
  const response = await request.head('https://example.com');
  // Verify status is 200 OK
  expect(response.ok()).toBeTruthy();
  // Access headers without a body
  console.log(response.headers());
});

//2. request.fetch():
// The fetch(): method is the most versatile way to make requests. 
/* Unlike shorthand methods like get() or post(), --> 'fetch()' allows you to manually specify 
   the HTTP method (GET,POST,PUT,DELETE,etc.) as an option. */
// Key Features:
/* Method flexibility: Can perform any HTTP verb.
Customization: Easily pass headers, query params, and request data.
Context sharing: It automatically includes cookies and credentials if the request object was 
                 created from a specific BrowserContext. */
test('General fetch request', async ({ request }) => {
  const response = await request.fetch('https://example.com', {
    method: 'POST',
    data: {
      name: 'New Item',
      price: 100
    },
    headers: {
      'Content-Type': 'application/json'
    }
  });

  expect(response.status()).toBe(201);
});


// Newman with Postman:

// Newman - command line tool run Postman collections directly
// Postman UI ---> XX
// Automatically test APIs,huge time saver,so many tests

// 1. No click based testing
// 2. No postman UI required
// 3. repeat and run tests in Newman multiple times
// 4. Newman tasks in background

// Steps to test/run postman collections APIs in CLI using Newman:
/* cmd:
  1. npm install -g newman(install newman)(1st time)
  2. newman -v (check version)
 From Postman:
3. Export Collection → collection.json file  in folder to postman
 cmd: 
4. cd  C:\PlayWrightAutomation\CollectionJSON
5. newman run Newman.postman_collection.json
6. npm install -g newman-reporter-html --->install hml report(1st time)
7. newman run Newman.postman_collection.json -r html --> html  report generation in folder */

 // Is Newman and Jenkins same?
  // Newman - Postman Collections
  // Jenkins - CI/CD - UI/API
  // entire Devops Flow

  // Jenkins -> Newman
  // newman can Collections -e QA.json

  // Postman - create tests
  // Newman - run the tests
  // Jenkins - Automate when/how tests are run.































































// put multiple requests
// To improve performance, use Promise.all() to fire multiple requests simultaneously. 
// This is ideal when the requests are independent
test('parallel PUT requests', async ({ request }) => {
   const urls = [
      'https://example.com',
      'https://example.com',
      'https://example.com'
   ];

   // Map URLs to PUT request promises
   const putRequests = urls.map((url, index) =>
      request.put(url, {
         data: { name: `Bulk Update ${index + 1}` }
      })
   );

   // Wait for all requests to complete
   const responses = await Promise.all(putRequests);

   // Validate all responses
   for (const response of responses) {
      expect(response.ok()).toBeTruthy();
   }
   
});

// put multiple requests using bear token authentication
test('Multiple PUT requests', async () => {
  const apiContext = await request.newContext({
    baseURL: 'https://api.example.com',
    extraHTTPHeaders: {
      Authorization: 'Bearer YOUR_TOKEN',
      'Content-Type': 'application/json',
    },
  });

  const payloads = [
    { id: 1, name: 'User One' },
    { id: 2, name: 'User Two' },
    { id: 3, name: 'User Three' },
  ];

  const responses = await Promise.all(
    payloads.map((payload) =>
      apiContext.put(`/users/${payload.id}`, {
        data: {
          name: payload.name,
        },
      })
    )
  );

  // Validate responses
  for (const response of responses) {
    expect(response.ok()).toBeTruthy();
    const body = await response.json();
    console.log(body);
  }

    await apiContext.dispose();
});

 // Best Practice:
 // 1. Use Promise.all() for independent API calls.
 // 2. Use sequential await loops when requests depend on previous responses.
 // 3. Reuse a single APIRequestContext instead of creating one per request.
 // 4. Add throttling if the API has rate limits.

