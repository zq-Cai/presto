// Custom Cypress commands

Cypress.Commands.add('register', (email: string, password: string, name: string) => {
  cy.visit('/register');
  cy.get('input[aria-label="Full name"]').type(name);
  cy.get('input[aria-label="Email address"]').type(email);
  cy.get('input[aria-label="Password"]').first().type(password);
  cy.get('input[aria-label="Confirm password"]').type(password);
  cy.get('button[aria-label="Create account"]').click();
  cy.url().should('include', '/dashboard');
});

Cypress.Commands.add('loginUser', (email: string, password: string) => {
  cy.visit('/login');
  cy.get('input[aria-label="Email address"]').type(email);
  cy.get('input[aria-label="Password"]').type(password);
  cy.get('button[aria-label="Login to your account"]').click();
  cy.url().should('include', '/dashboard');
});

declare global {
  namespace Cypress {
    interface Chainable {
      register(email: string, password: string, name: string): Chainable<void>;
      loginUser(email: string, password: string): Chainable<void>;
    }
  }
}

export {};
