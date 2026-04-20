# UI/UX Design Decisions

This document describes the key UI/UX decisions made in Presto to improve usability, clarity, and overall experience.

---

## 1. Consistent Navigation Structure

- A **persistent NavBar** is present on all authenticated screens (dashboard, editor). It always shows the app logo and a clearly labelled Logout button so users never feel lost.
- The editor always shows a **"Back to Dashboard"** button in the top-left corner, matching the mental model of navigating into and out of a presentation.

---

## 2. Dashboard Card Design

- Each presentation is displayed as a **2:1 width:height card** with a thumbnail, title, description, and slide count badge.
- Cards are arranged in a **responsive grid** (4 columns on desktop → 2 on tablet → 1 on mobile) so the layout degrades gracefully at any viewport width.
- A **grey placeholder** is shown for presentations without a thumbnail, so cards maintain consistent proportions rather than collapsing.
- Cards are sorted by **creation time (newest first)**, which is what users intuitively expect when managing content.

---

## 3. Slide Navigation Arrows

- Left/right navigation arrows only appear when there are **2 or more slides**, avoiding visual clutter on single-slide presentations.
- When a user is on the **first slide**, the left arrow is visually disabled (greyed out) so it is immediately clear that there is no further navigation in that direction. Same for last slide and right arrow.
- Arrow keys on the keyboard also navigate slides, matching the expectation of users who are rehearsing presentations.

---

## 4. Inline Title Editing

- The presentation title is always visible at the top of the editor. An **edit icon** sits directly next to it so the affordance for editing is immediately obvious without cluttering the toolbar.
- Clicking the icon opens a focused modal with just the title field and Save/Cancel buttons — a deliberate minimal design so users can make a quick change without being distracted.

---

## 5. Slide Canvas and Element Interaction

- Elements have a **soft grey border** so they are easy to distinguish from the slide background without being distracting in preview/presentation mode (where borders are hidden).
- **Double-clicking** an element opens its edit modal, consistent with standard desktop application conventions.
- **Right-clicking** deletes an element — a fast interaction for removing unwanted content, and consistent with the spec requirement. A brief `wait` ensures the action registers reliably.
- New elements are placed **centred on the slide** rather than at the top-left corner (where they would overlap anything already there), reducing the need to immediately reposition them.

---

## 6. Modal Behaviour

- All modals (Create Presentation, Edit Title, Add Element, Delete Confirmation) include both a **Cancel** and a **primary action** button, giving users a clear, safe exit path.
- The Create Presentation modal closes only after the store is successfully saved, preventing the dashboard from appearing before the new presentation is visible.
- Delete confirmations use an explicit **"Yes" / "No"** pair rather than "Delete" / "Cancel" to reduce the cognitive load of a potentially destructive action.

---

## 7. Error Feedback

- API and validation errors are shown in a **Snackbar-style alert** at the top of the screen rather than blocking the UI with a dialog. It auto-dismisses but also includes an explicit close button for immediate dismissal.
- Validation errors (e.g. password mismatch on register) fire client-side **before** any network request, so the user gets instant feedback.

---

## 8. Slide Control Panel

- The slide control panel shows all slides as numbered thumbnails in a scrollable list, making it easy to jump to any slide in a long presentation.
- Each thumbnail renders the actual slide content (background + elements) at a reduced scale, giving a real preview rather than just a number label.

---

## 9. Preview Mode

- The Preview button takes the user directly to a full-screen view without opening a new browser tab, making it work reliably in all environments (including automated tests).
- In preview mode all element borders are hidden and the slide fills the viewport, giving a clean presentation experience.
- Keyboard arrow keys work in preview mode, so users can advance slides without reaching for a mouse.

---

## 10. Responsive Design

- The layout uses **MUI Grid** with responsive breakpoints (`xs`, `sm`, `md`, `lg`) so the application is usable on phones (≥400px wide) and tablets without horizontal scrolling.
- The slide canvas uses a fixed 16:9 aspect ratio enforced with CSS so it never distorts on different screen sizes.
