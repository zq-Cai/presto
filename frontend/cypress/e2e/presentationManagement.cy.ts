/**
 * Presentation Management Tests
 *
 * Tests additional presentation features: slide management, navigation,
 * image/video elements, URL-based slide loading, and back button.
 */

const PM_EMAIL = `pm_${Date.now()}@presto.test`;
const PM_PASSWORD = 'PmPass321!';
const PM_NAME = 'PM Tester';
const PM_PRES = 'PM Presentation';

describe('Presentation Management', () => {
  before(() => {
    cy.register(PM_EMAIL, PM_PASSWORD, PM_NAME);
    cy.get('button[aria-label="Logout"]').click();
  });

  beforeEach(() => {
    cy.loginUser(PM_EMAIL, PM_PASSWORD);
    cy.get('[data-testid="new-presentation-btn"]').click();
    cy.get('input[aria-label="Presentation name"]').type(PM_PRES);
    cy.get('button[aria-label="Create presentation"]').click();
    cy.get('[role="dialog"]').should('not.exist');
    cy.wait(500);
    cy.contains(PM_PRES).first().click();
    cy.url().should('include', '/presentation');
    cy.wait(800);
  });

  it('1. Back button returns to dashboard from editor', () => {
    cy.get('button[aria-label="Back to dashboard"]').click();
    cy.url().should('include', '/dashboard');
  });

  it('2. Dashboard card shows correct slide count after adding slides', () => {
    cy.get('[data-testid="add-slide-btn"]').click();
    cy.wait(800);
    cy.get('[data-testid="add-slide-btn"]').click();
    cy.wait(800);
    cy.get('button[aria-label="Back to dashboard"]').click();
    cy.url().should('include', '/dashboard');
    cy.contains('3 slide').should('exist');
  });

  it('3. Slide counter updates when slides are added', () => {
    cy.get('[data-testid="add-slide-btn"]').click();
    cy.wait(800);
    cy.contains(/Slide \d+ of 2/).should('exist');
  });

  it('4. URL updates to reflect current slide number', () => {
    cy.get('[data-testid="add-slide-btn"]').click();
    cy.wait(800);
    // After adding, we land on the new last slide. Go back to slide 1 first, then Next.
    cy.get('button[aria-label="Previous slide"]').click();
    cy.wait(300);
    cy.get('button[aria-label="Next slide"]').click();
    cy.url().should('match', /\/presentation\/[^/]+\/2/);
  });

  it('5. Navigating to slide 1 URL loads first slide', () => {
    cy.get('[data-testid="add-slide-btn"]').click();
    cy.wait(800);
    cy.url().then((url) => {
      const base = url.replace(/\/\d+$/, '');
      cy.visit(`${base}/1`);
      cy.url().should('match', /\/presentation\/[^/]+\/1/);
    });
  });

  it('6. Previous slide button is disabled on the first slide', () => {
    // Need at least 2 slides for navigation buttons to appear
    cy.get('[data-testid="add-slide-btn"]').click();
    cy.wait(800);
    // After adding, we land on slide 2. Go back to slide 1 — Previous should be disabled
    cy.get('button[aria-label="Previous slide"]').click();
    cy.wait(300);
    cy.url().should('match', /\/presentation\/[^/]+\/1/);
    cy.get('button[aria-label="Previous slide"]').should('be.disabled');
  });

  it('7. Next slide button is disabled on the last slide', () => {
    // Need at least 2 slides for navigation buttons to appear
    cy.get('[data-testid="add-slide-btn"]').click();
    cy.wait(800);
    // After adding a slide, we land on the new last slide — Next should be disabled
    cy.get('button[aria-label="Next slide"]').should('be.disabled');
  });

  it('8. Can delete a slide when there are multiple slides', () => {
    cy.get('[data-testid="add-slide-btn"]').click();
    cy.wait(800);
    cy.contains(/Slide \d+ of 2/).should('exist');
    cy.get('button[aria-label="Delete current slide"]').click();
    cy.contains('button', 'Yes').click();
    cy.wait(800);
    cy.contains(/Slide \d+ of 1/).should('exist');
  });

  it('9. Adds an image element via URL and verifies it appears', () => {
    cy.get('button[aria-label="Add image element"]').click();
    cy.get('[role="dialog"]').should('be.visible');
    cy.get('input[aria-label="Width percentage"]').first().clear().type('50');
    cy.get('input[aria-label="Height percentage"]').first().clear().type('40');
    cy.get('input[aria-label="Image URL"]').type('https://via.placeholder.com/200x100');
    cy.get('input[aria-label="Image alt text"]').type('Placeholder');
    cy.contains('button', /^Add$/).click();
    cy.wait(800);
    cy.get('img[alt="Placeholder"]').should('exist');
  });

  it('10. Adds a video element and verifies it appears', () => {
    cy.get('button[aria-label="Add video element"]').click();
    cy.get('[role="dialog"]').should('be.visible');
    cy.get('input[aria-label="Width percentage"]').first().clear().type('50');
    cy.get('input[aria-label="Height percentage"]').first().clear().type('40');
    cy.get('input[aria-label="YouTube embed URL"]').type('https://www.youtube.com/embed/dQw4w9WgXcQ');
    cy.contains('button', /^Add$/).click();
    cy.wait(800);
    cy.get('iframe').should('exist');
  });

  it('11. Updates presentation title and verifies it persists', () => {
    cy.get('[data-testid="edit-title-btn"]').click();
    cy.get('input[aria-label="Presentation title"]').clear().type('Renamed Title');
    cy.contains('button', 'Save').click();
    cy.wait(800);
    cy.contains('Renamed Title').should('exist');
  });

  it('12. Slide control panel shows slide thumbnails', () => {
    cy.get('[data-testid="add-slide-btn"]').click();
    cy.wait(800);
    cy.get('button[aria-label="Open slide control panel"]').click();
    cy.wait(500);
    cy.get('button[aria-label="Go to Slide 1"]').should('exist');
    cy.get('button[aria-label="Go to Slide 2"]').should('exist');
    cy.contains('button', 'Close').click();
  });
});
