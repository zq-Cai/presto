# Testing

## UI Testing Overview

All UI tests are written using **Cypress** and live in `frontend/cypress/e2e/`. They are run with:

```bash
cd frontend
npm run test
```

There are **5 test suites** covering **52 tests** in total.

---

## Happy Path (`happyPath.cy.ts`)

The happy path tests the core user journey end-to-end:

1. **Registers successfully** — fills in name, email, password, confirm password and submits the form
2. **Creates a new presentation** — clicks "New Presentation", enters a name, and confirms it appears on the dashboard
3. **Updates thumbnail and name** — opens the editor, edits the title via the inline edit button, then updates the thumbnail via URL
4. **Adds slides** — clicks "Add Slide" twice, verifies the slide counter reads "Slide X of 3"
5. **Switches between slides** — clicks Next to go to slide 2, then Previous to return to slide 1, verified via URL
6. **Deletes a presentation** — clicks "Delete Presentation", confirms "Yes", and verifies it disappears from the dashboard
7. **Logs out** — clicks the Logout button, confirms the user is returned to the landing page
8. **Logs back in** — visits `/login`, enters credentials, and confirms redirect to `/dashboard`

---

## Alternative Path (`alternativePath.cy.ts`)

### Rationale

The happy path covers presentation-level CRUD (create, rename, delete) and basic slide navigation. The alternative path focuses on a different and equally important workflow: **building slide content**. This tests the slide canvas interactions — adding, editing and deleting individual elements — as well as slide-level features like the theme picker and slide control panel. These represent the most frequently used features when actually preparing a presentation, so correctness here is critical.

### Steps

1. **Registers and logs in** via the shared `cy.register` / `cy.loginUser` custom commands
2. **Creates a new presentation** and navigates into the editor (done in `beforeEach` so each test is independent)
3. **Adds a text element** — opens the Add Text modal, sets width/height, types content, clicks "Add", and verifies the text appears on the canvas
4. **Adds a code element** — opens the Add Code modal, enters Python code, clicks "Add", and verifies a `<pre>` block renders with syntax highlighting
5. **Opens the theme picker** — clicks the theme button, selects "Custom" → "Solid", enters a hex colour, saves, and verifies no error occurs
6. **Opens the slide control panel** — adds a second slide, opens the panel, verifies both "Go to Slide 1" and "Go to Slide 2" buttons exist, then navigates via the panel
7. **Shows error when deleting the only slide** — with a single slide, clicks "Delete Slide", and confirms an error alert appears (preventing accidental loss of the only slide)
8. **Logs out successfully** — clicks Logout and confirms the URL returns to the landing/login page

---

## Additional Test Suites

### Error Handling (`errorHandling.cy.ts`) — 13 tests

Covers all error and cancellation flows:
- Password mismatch on register
- Duplicate email on register
- Wrong password / non-existent email on login
- Error popup can be dismissed by clicking close
- Delete presentation "No" cancels deletion
- Create presentation "Cancel" closes modal without creating
- Cannot delete the only slide (error message shown)
- Delete slide "No" cancels slide deletion
- Edit title "Cancel" does not save
- Landing page Login/Register navigation links

### Presentation Management (`presentationManagement.cy.ts`) — 12 tests

Tests presentation and slide management details:
- Back button returns to dashboard
- Dashboard card shows correct slide count
- Slide counter updates when slides are added
- URL updates to reflect current slide number
- Navigating to a specific slide URL works
- Previous slide disabled on first slide
- Next slide disabled on last slide
- Deleting a slide when multiple slides exist
- Adding an image element and verifying it renders
- Adding a video element (YouTube embed) and verifying it renders
- Renaming the presentation persists
- Slide control panel shows all slide thumbnails

### Preview Mode (`previewMode.cy.ts`) — 11 tests

Tests the full-screen preview feature:
- Entering preview mode from the editor
- Slide counter visible in preview
- Previous/Next navigation buttons in preview
- URL updates in preview when navigating
- Keyboard arrow keys navigate between slides
- Right arrow does not go past the last slide
- Direct URL to a specific preview slide loads correctly
