// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })
Cypress.Commands.add("createUser", (firstName, surName) => {
  return cy.request("POST", "http://localhost:8080/users", {
    firstName: firstName,
    surName: surName,
  });
});

Cypress.Commands.add("editUser", (userId, firstName, surName) => {
  return cy.request(
    "PUT",
    `http://localhost:8080/users/${userId}?firstName=${firstName}&surName=${surName}`,
  );
});

Cypress.Commands.add("deleteUser", (userId) => {
  return cy.request("DELETE", `http://localhost:8080/users/${userId}`);
});

Cypress.Commands.add("getUser", (userId) => {
  return cy.request({
    method: "GET",
    url: `http://localhost:8080/users/${userId}`,
    failOnStatusCode: false,
  });
});
