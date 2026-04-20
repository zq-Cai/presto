/**
 * Preview Mode Tests
 *
 * Tests the slideshow preview functionality: entering preview, navigating
 * slides with buttons and keyboard, slide counter, and URL updates.
 */

const PV_EMAIL = `pv_${Date.now()}@presto.test`;
const PV_PASSWORD = 'PvPass654!';
const PV_NAME = 'Preview Tester';

describe('Preview Mode', () => {
  before(() => {
    cy.register(PV_EMAIL, PV_PASSWORD, PV_NAME);

    // Create a 3-slide presentation for preview tests
    cy.get('[data-testid="new-presentation-btn"]').click();
    cy.get('input[aria-label="Presentation name"]').type('Preview Test Pres');
    cy.get('button[aria-label="Create presentation"]').click();
    cy.wait(500);
    cy.contains('Preview Test Pres').click();

    cy.get('[data-testid="add-slide-btn"]').click();
    cy.wait(300);
    cy.get('[data-testid="add-slide-btn"]').click();
    cy.wait(300);

    cy.contains('button', 'Logout').click();
  });

  beforeEach(() => {
    cy.loginUser(PV_EMAIL, PV_PASSWORD);
    cy.contains('Preview Test Pres').click();
    cy.url().should('include', '/presentation');
    cy.get('button[aria-label="Preview presentation"]').click();
    cy.url().should('include', '/preview');
  });

  it('1. Enters preview mode from editor', () => {
    cy.url().should('include', '/preview');
  });

  it('2. Preview shows slide counter', () => {
    cy.contains('1 / 3').should('exist');
  });

  it('3. Previous slide button is disabled on first slide in preview', () => {
    cy.get('button[aria-label="Previous slide"]').should('be.disabled');
  });

  it('4. Can navigate to next slide in preview', () => {
    cy.get('button[aria-label="Next slide"]').click();
    cy.contains('2 / 3').should('exist');
  });

  it('5. Preview URL updates when navigating slides', () => {
    cy.get('button[aria-label="Next slide"]').click();
    cy.url().should('match', /\/preview\/[^/]+\/2/);
  });

  it('6. Next slide button is disabled on last slide in preview', () => {
    cy.get('button[aria-label="Next slide"]').click();
    cy.wait(200);
    cy.get('button[aria-label="Next slide"]').click();
    cy.wait(200);
    cy.get('button[aria-label="Next slide"]').should('be.disabled');
  });

  it('7. Can navigate back with previous button in preview', () => {
    cy.get('button[aria-label="Next slide"]').click();
    cy.wait(200);
    cy.get('button[aria-label="Previous slide"]').click();
    cy.contains('1 / 3').should('exist');
  });

  it('8. Keyboard right arrow navigates to next slide in preview', () => {
    cy.get('body').type('{rightarrow}');
    cy.contains('2 / 3').should('exist');
  });

  it('9. Keyboard left arrow navigates to previous slide in preview', () => {
    cy.get('button[aria-label="Next slide"]').click();
    cy.wait(200);
    cy.get('body').type('{leftarrow}');
    cy.contains('1 / 3').should('exist');
  });

  it('10. Keyboard right arrow does not go past last slide', () => {
    cy.get('body').type('{rightarrow}');
    cy.wait(100);
    cy.get('body').type('{rightarrow}');
    cy.wait(100);
    cy.get('body').type('{rightarrow}');
    cy.wait(100);
    cy.contains('3 / 3').should('exist');
  });

  it('11. Direct URL to slide 2 in preview loads correctly', () => {
    cy.url().then((url) => {
      const base = url.replace(/\/\d+$/, '');
      cy.visit(`${base}/2`);
      cy.contains('2 / 3').should('exist');
    });
  });
});
