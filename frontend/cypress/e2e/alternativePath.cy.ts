/**
 * Alternative Path UI Test: Slide Element Editing
 *
 * Rationale: This path tests the core content creation workflow — adding,
 * editing, and deleting slide elements — which is distinct from the happy path
 * that focuses on presentation-level CRUD operations. Testing this path ensures
 * that the slide canvas interactions (text/code blocks, theme picker, slide
 * control panel) work correctly as they represent the most frequently used
 * features when building a presentation.
 *
 * Steps:
 * 1. Login with a fresh account
 * 2. Create a presentation
 * 3. Add a text element and verify it appears
 * 4. Double-click to edit the text element and save changes
 * 5. Right-click the text element to delete it
 * 6. Add a code element and verify syntax highlighting container renders
 * 7. Open theme picker and set a solid background colour
 * 8. Open the slide control panel and navigate using it
 * 9. Verify error popup shows when trying to delete the only slide
 * 10. Logout
 */

const ALT_EMAIL = `alt_${Date.now()}@presto.test`;
const ALT_PASSWORD = 'AltPass456!';
const ALT_NAME = 'Alt Tester';
const ALT_PRES = 'Alt Test Presentation';

describe('Alternative Path: Element Editing & Slide Controls', () => {
  before(() => {
    cy.register(ALT_EMAIL, ALT_PASSWORD, ALT_NAME);
    cy.get('button[aria-label="Logout"]').click();
  });

  beforeEach(() => {
    cy.loginUser(ALT_EMAIL, ALT_PASSWORD);
    cy.get('[data-testid="new-presentation-btn"]').click();
    cy.get('input[aria-label="Presentation name"]').type(ALT_PRES);
    cy.get('button[aria-label="Create presentation"]').click();
    cy.get('[role="dialog"]').should('not.exist');
    cy.wait(500);
    cy.contains(ALT_PRES).first().click();
    cy.url().should('include', '/presentation');
    cy.wait(800);
  });

  it('3. Adds a text element and verifies it appears on the slide', () => {
    cy.get('[data-testid="add-text-btn"]').click();
    cy.get('[role="dialog"]').should('be.visible');
    cy.get('input[aria-label="Width percentage"]').first().clear().type('40');
    cy.get('input[aria-label="Height percentage"]').first().clear().type('20');
    cy.get('textarea[aria-label="Text content"]').type('Hello Presto');
    cy.contains('button', /^Add$/).click();
    cy.wait(800);

    cy.contains('Hello Presto').should('exist');
  });

  it('4. Double-clicks text element to edit it', () => {
    cy.get('[data-testid="add-text-btn"]').click();
    cy.get('[role="dialog"]').should('be.visible');
    cy.get('input[aria-label="Width percentage"]').first().clear().type('40');
    cy.get('input[aria-label="Height percentage"]').first().clear().type('20');
    cy.get('textarea[aria-label="Text content"]').type('Editable Text');
    cy.contains('button', /^Add$/).click();
    cy.wait(800);

    cy.contains('Editable Text').dblclick({ force: true });
    cy.wait(500);

    cy.get('textarea[aria-label="Text content"]').clear().type('Updated Text');
    cy.contains('button', 'Save').click();
    cy.wait(800);

    cy.contains('Updated Text').should('exist');
  });

  it('5. Right-clicks text element to delete it', () => {
    cy.get('[data-testid="add-text-btn"]').click();
    cy.get('[role="dialog"]').should('be.visible');
    cy.get('input[aria-label="Width percentage"]').first().clear().type('30');
    cy.get('input[aria-label="Height percentage"]').first().clear().type('15');
    cy.get('textarea[aria-label="Text content"]').type('Delete Me');
    cy.contains('button', /^Add$/).click();
    cy.wait(800);

    cy.contains('Delete Me').rightclick({ force: true });
    cy.wait(800);
    cy.contains('Delete Me').should('not.exist');
  });

  it('6. Adds a code element and verifies it renders', () => {
    cy.get('button[aria-label="Add code element"]').click();
    cy.get('[role="dialog"]').should('be.visible');
    cy.get('input[aria-label="Width percentage"]').first().clear().type('60');
    cy.get('input[aria-label="Height percentage"]').first().clear().type('40');
    cy.get('textarea[aria-label="Code content"]').type('def hello():\n    print("Hello World")');
    cy.contains('button', /^Add$/).click();
    cy.wait(800);

    cy.get('pre').should('exist');
  });

  it('7. Opens theme picker and sets a background colour', () => {
    cy.get('button[aria-label="Open theme picker"]').click();
    cy.wait(500);

    cy.contains('button', 'Custom').click();
    cy.contains('button', 'Solid').first().click();
    cy.get('input[aria-label="Background colour"]').first().clear().type('#ff0000');
    cy.contains('button', 'Save').click();
    cy.wait(500);
  });

  it('8. Opens slide control panel and navigates', () => {
    cy.get('[data-testid="add-slide-btn"]').click();
    cy.wait(800);

    cy.get('button[aria-label="Open slide control panel"]').click();
    cy.wait(500);

    cy.get('button[aria-label="Go to Slide 1"]').click();
    cy.wait(500);

    cy.url().should('match', /\/presentation\/[^/]+\/1/);
  });

  it('9. Shows error when trying to delete the only slide', () => {
    cy.get('button[aria-label="Delete current slide"]').click();
    cy.wait(500);
    cy.get('[role="alert"]').should('exist');
  });

  it('10. Logs out successfully', () => {
    cy.get('button[aria-label="Logout"]').click();
    cy.url().should('match', /\/(login)?$/);
  });
});
