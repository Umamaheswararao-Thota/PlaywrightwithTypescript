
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
































