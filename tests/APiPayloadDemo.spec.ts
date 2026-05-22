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