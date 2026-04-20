/**
 * Error Handling & Validation Tests
 *
 * Tests all error paths: mismatched passwords, wrong credentials,
 * empty field validation, error popup dismissal, and cancel/no confirmations.
 */

const ERR_EMAIL = `err_${Date.now()}@presto.test`;
const ERR_PASSWORD = 'ErrPass789!';
const ERR_NAME = 'Error Tester';

describe('Error Handling & Validation', () => {
  before(() => {
    cy.register(ERR_EMAIL, ERR_PASSWORD, ERR_NAME);
    cy.contains('button', 'Logout').click();
  });

  it('1. Shows error when passwords do not match on register', () => {
    cy.visit('/register');
    cy.get('input[aria-label="Full name"]').type('Test User');
    cy.get('input[aria-label="Email address"]').type(`mismatch_${Date.now()}@test.com`);
    cy.get('input[aria-label="Password"]').first().type('Password123!');
    cy.get('input[aria-label="Confirm password"]').type('DifferentPass!');
    cy.get('button[aria-label="Create account"]').click();
    cy.get('[role="alert"]').should('contain', 'Passwords do not match');
  });

  it('2. Shows error when registering with an already-used email', () => {
    cy.visit('/register');
    cy.get('input[aria-label="Full name"]').type(ERR_NAME);
    cy.get('input[aria-label="Email address"]').type(ERR_EMAIL);
    cy.get('input[aria-label="Password"]').first().type(ERR_PASSWORD);
    cy.get('input[aria-label="Confirm password"]').type(ERR_PASSWORD);
    cy.get('button[aria-label="Create account"]').click();
    cy.get('[role="alert"]').should('exist');
  });

  it('3. Shows error when logging in with wrong password', () => {
    cy.visit('/login');
    cy.get('input[aria-label="Email address"]').type(ERR_EMAIL);
    cy.get('input[aria-label="Password"]').type('WrongPassword!');
    cy.get('button[aria-label="Login to your account"]').click();
    cy.get('[role="alert"]').should('exist');
    cy.url().should('include', '/login');
  });

  it('4. Shows error when logging in with non-existent email', () => {
    cy.visit('/login');
    cy.get('input[aria-label="Email address"]').type('nobody@doesnotexist.com');
    cy.get('input[aria-label="Password"]').type('SomePass123!');
    cy.get('button[aria-label="Login to your account"]').click();
    cy.get('[role="alert"]').should('exist');
    cy.url().should('include', '/login');
  });

  it('5. Error popup can be dismissed by clicking close', () => {
    cy.visit('/login');
    cy.get('input[aria-label="Email address"]').type('nobody@doesnotexist.com');
    cy.get('input[aria-label="Password"]').type('WrongPass!');
    cy.get('button[aria-label="Login to your account"]').click();
    cy.get('[role="alert"]').should('exist');
    cy.get('[role="alert"]').find('button').click();
    cy.get('[role="alert"]').should('not.exist');
  });

  it('6. Stays on login page after failed login', () => {
    cy.visit('/login');
    cy.get('input[aria-label="Email address"]').type('wrong@test.com');
    cy.get('input[aria-label="Password"]').type('badpass');
    cy.get('button[aria-label="Login to your account"]').click();
    cy.url().should('include', '/login');
  });

  it('7. Delete presentation - clicking No cancels deletion', () => {
    cy.loginUser(ERR_EMAIL, ERR_PASSWORD);
    cy.get('[data-testid="new-presentation-btn"]').click();
    cy.get('input[aria-label="Presentation name"]').type('Do Not Delete');
    cy.get('button[aria-label="Create presentation"]').click();
    cy.get('[role="dialog"]').should('not.exist');
    cy.contains('Do Not Delete').click();
    cy.url().should('include', '/presentation');

    cy.get('[data-testid="delete-presentation-btn"]').click();
    cy.contains('button', 'No').click();
    cy.url().should('include', '/presentation');
    cy.contains('Do Not Delete').should('exist');
  });

  it('8. Create presentation modal - Cancel closes without creating', () => {
    cy.loginUser(ERR_EMAIL, ERR_PASSWORD);
    cy.get('[data-testid="new-presentation-btn"]').click();
    cy.get('input[aria-label="Presentation name"]').type('Should Not Appear');
    cy.contains('button', 'Cancel').click();
    cy.contains('Should Not Appear').should('not.exist');
  });

  it('9. Cannot delete the only slide - shows error', () => {
    cy.loginUser(ERR_EMAIL, ERR_PASSWORD);
    cy.get('[data-testid="new-presentation-btn"]').click();
    cy.get('input[aria-label="Presentation name"]').type('Single Slide Pres');
    cy.get('button[aria-label="Create presentation"]').click();
    cy.get('[role="dialog"]').should('not.exist');
    cy.contains('Single Slide Pres').click();

    cy.get('button[aria-label="Delete current slide"]').click();
    cy.get('[role="alert"]').should('exist');
  });

  it('10. Delete slide confirmation - clicking No cancels slide deletion', () => {
    cy.loginUser(ERR_EMAIL, ERR_PASSWORD);
    cy.get('[data-testid="new-presentation-btn"]').click();
    cy.get('input[aria-label="Presentation name"]').type('Multi Slide Cancel');
    cy.get('button[aria-label="Create presentation"]').click();
    cy.get('[role="dialog"]').should('not.exist');
    cy.contains('Multi Slide Cancel').first().click();
    cy.wait(500);

    cy.get('[data-testid="add-slide-btn"]').click();
    cy.wait(800);
    cy.contains(/Slide \d+ of 2/).should('exist');

    cy.get('button[aria-label="Delete current slide"]').click();
    cy.contains('button', 'No').click();
    cy.contains(/Slide \d+ of 2/).should('exist');
  });

  it('11. Edit title modal - Cancel does not save changes', () => {
    cy.loginUser(ERR_EMAIL, ERR_PASSWORD);
    cy.get('[data-testid="new-presentation-btn"]').click();
    cy.get('input[aria-label="Presentation name"]').type('Original Title');
    cy.get('button[aria-label="Create presentation"]').click();
    cy.get('[role="dialog"]').should('not.exist');
    cy.contains('Original Title').click();

    cy.get('[data-testid="edit-title-btn"]').click();
    cy.get('input[aria-label="Presentation title"]').clear().type('Changed Title');
    cy.contains('button', 'Cancel').click();
    cy.contains('Original Title').should('exist');
  });

  it('12. Landing page has Login and Register navigation links', () => {
    cy.visit('/');
    cy.get('button[aria-label="Go to login"]').should('exist');
    cy.get('button[aria-label="Go to register"]').should('exist');
  });

  it('13. Landing page Login button navigates to /login', () => {
    cy.visit('/');
    cy.get('button[aria-label="Go to login"]').click();
    cy.url().should('include', '/login');
  });
});
