/**
 * Happy Path UI Test
 * Tests the core user journey: register → create presentation →
 * edit title/thumbnail → add slides → navigate → delete → logout → login
 */

const TEST_EMAIL = `test_${Date.now()}@presto.test`;
const TEST_PASSWORD = 'TestPass123!';
const TEST_NAME = 'Presto Tester';
const PRESENTATION_NAME = 'My Test Presentation';
const NEW_TITLE = 'Updated Presentation Title';

describe('Happy Path', () => {
  it('1. Registers successfully', () => {
    cy.visit('/');
    cy.contains('Register').click();
    cy.url().should('include', '/register');

    cy.get('input[aria-label="Full name"]').type(TEST_NAME);
    cy.get('input[aria-label="Email address"]').type(TEST_EMAIL);
    cy.get('input[aria-label="Password"]').first().type(TEST_PASSWORD);
    cy.get('input[aria-label="Confirm password"]').type(TEST_PASSWORD);
    cy.get('button[aria-label="Create account"]').click();

    cy.url().should('include', '/dashboard');
  });

  it('2. Creates a new presentation successfully', () => {
    cy.loginUser(TEST_EMAIL, TEST_PASSWORD);

    cy.get('[data-testid="new-presentation-btn"]').click();
    cy.get('input[aria-label="Presentation name"]').type(PRESENTATION_NAME);
    cy.get('button[aria-label="Create presentation"]').click();
    cy.get('[role="dialog"]').should('not.exist');
    cy.contains(PRESENTATION_NAME).should('exist');
  });

  it('3. Updates the thumbnail and name of the presentation successfully', () => {
    cy.loginUser(TEST_EMAIL, TEST_PASSWORD);

    cy.contains(PRESENTATION_NAME).first().click();
    cy.url().should('include', '/presentation');
    cy.wait(500);

    // Edit title
    cy.get('[data-testid="edit-title-btn"]').click();
    cy.get('input[aria-label="Presentation title"]').clear().type(NEW_TITLE);
    cy.contains('button', 'Save').click();

    cy.wait(800);
    cy.contains(NEW_TITLE).should('exist');

    // Update thumbnail via URL
    cy.get('button[aria-label="Update thumbnail"]').click();
    cy.get('input[aria-label="Thumbnail URL"]').type('https://via.placeholder.com/400x200');
    cy.contains('button', 'Save').click();
    cy.wait(500);
  });

  it('4. Adds some slides in a slideshow deck successfully', () => {
    cy.loginUser(TEST_EMAIL, TEST_PASSWORD);

    cy.contains(NEW_TITLE).first().click();
    cy.url().should('include', '/presentation');
    cy.wait(800);

    // Add 2 more slides
    cy.get('[data-testid="add-slide-btn"]').click();
    cy.wait(800);
    cy.get('[data-testid="add-slide-btn"]').click();
    cy.wait(800);

    // Should show "Slide X of 3"
    cy.contains(/Slide \d+ of 3/).should('exist');
  });

  it('5. Switches between slides successfully', () => {
    cy.loginUser(TEST_EMAIL, TEST_PASSWORD);
    cy.contains(NEW_TITLE).first().click();
    cy.url().should('include', '/presentation');
    cy.wait(500);

    cy.get('button[aria-label="Next slide"]').click();
    cy.url().should('match', /\/presentation\/[^/]+\/2/);

    cy.get('button[aria-label="Previous slide"]').click();
    cy.url().should('match', /\/presentation\/[^/]+\/1/);
  });

  it('6. Deletes a presentation successfully', () => {
    cy.loginUser(TEST_EMAIL, TEST_PASSWORD);
    cy.contains(NEW_TITLE).first().click();
    cy.wait(500);

    cy.get('[data-testid="delete-presentation-btn"]').click();
    cy.contains('button', 'Yes').click();

    cy.url().should('include', '/dashboard');
    cy.wait(800);
    cy.contains(NEW_TITLE).should('not.exist');
  });

  it('7. Logs out of the application successfully', () => {
    cy.loginUser(TEST_EMAIL, TEST_PASSWORD);
    cy.get('button[aria-label="Logout"]').click();
    cy.url().should('match', /\/(login)?$/);
  });

  it('8. Logs back into the application successfully', () => {
    cy.visit('/login');
    cy.get('input[aria-label="Email address"]').type(TEST_EMAIL);
    cy.get('input[aria-label="Password"]').type(TEST_PASSWORD);
    cy.get('button[aria-label="Login to your account"]').click();
    cy.url().should('include', '/dashboard');
  });
});
