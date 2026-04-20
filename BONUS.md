# Bonus Features

This document describes the bonus features implemented in Presto beyond the core specification.

---

## 1. Automatic Code Syntax Highlighting with Language Detection

**Feature:** When a code element is added to a slide, the application automatically detects the programming language from the code content and applies appropriate syntax highlighting — no manual language selection required.

**Supported languages:** JavaScript, Python, C (as required by 2.3.4), plus additional languages supported by the underlying highlighting library.

**Implementation:** Uses the `highlight.js` library with `highlightAuto()` to detect the language and apply token-based colouring. The highlighted output is rendered in a `<pre>` block with the monospace font preserved, satisfying the requirement that code blocks do not change `font-family`.

**Why it improves UX:** Users do not need to know in advance what language their code is in, and the highlighting immediately makes the code readable on the slide without any extra steps.

---

## 2. Keyboard Navigation in Preview Mode

**Feature:** In the full-screen preview mode, users can navigate between slides using the **left** and **right arrow keys** in addition to clicking the on-screen buttons.

**Implementation:** A `keydown` event listener is attached when the PreviewPage mounts and removed on unmount. Left arrow decrements the slide index; right arrow increments it, with boundary checks to prevent going past the first or last slide.

**Why it improves UX:** This is the expected behaviour for any presentation tool — users rehearsing a talk should be able to advance slides with a keypress, not a mouse click. It mirrors the behaviour of professional presentation software.

---

## 3. Slide Thumbnails in the Slide Control Panel

**Feature:** The slide control panel (2.4.3) shows each slide as a mini-preview that renders the actual slide content — including background colour/gradient/image and all elements — rather than just a slide number label.

**Implementation:** Each thumbnail in the panel reuses the `SlideCanvas` component rendered at a small scale (via CSS `transform: scale()`), so the thumbnail is a live, accurate miniature of the real slide.

**Why it improves UX:** Users can visually identify slides at a glance instead of having to remember which content is on "Slide 3" vs "Slide 4", especially useful for presentations with many slides.

---

## 4. Centred Element Placement

**Feature:** When a new element is added to a slide, it is automatically placed at the **centre of the slide** rather than the top-left corner (as required by the base spec).

**Implementation:** The `x` and `y` coordinates are calculated as `(100 - width) / 2` and `(100 - height) / 2` respectively, so the element's top-left corner is offset to visually centre it within the 100×100 slide coordinate space.

**Why it improves UX:** Placing elements at the top-left means they always overlap with existing content. Centring them reduces the number of repositioning steps a user needs to take after adding a new element.
