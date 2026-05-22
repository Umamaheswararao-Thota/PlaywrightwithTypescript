// This test demonstrates the use of the FakerJS library to generate random test data for a web form.
// FakerJS is a popular library for generating fake data such as names,addresses,phone numbers,and more. 
// In this test,use FakerJS to fill in an email address field on a webpage with a randomly generated name.  

import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';
import { fakerEN_IN } from '@faker-js/faker';

// Usage: Generates fresh data every run, Avoids duplicate data,
 // no manual preparation, Dood for dynamic testing
test('Generating Random Testdata using FakerJS ', async ({ page }) => {
   // generate Random names
    console.log(faker.person.firstName())
  
  // generate Indian names
  // console.log(fakerEN_IN.person.firstName())

   // generate Phone number
  //console.log(fakerEN_IN.phone.number())

   // generate location/state names
  // console.log(fakerEN_IN.location.state())

  await page.goto('https://testautomationpractice.blogspot.com/p/playwrightpractice.html');
  
  await page.getByLabel('Email Address:').fill(fakerEN_IN.person.firstName())

});