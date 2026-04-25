# AI Usage Report — Assignment 4

**Student:** Abdullah Albalwi (202347130)  
**Course:** SWE363 — Web Engineering  
**Date:** April 2026

This report documents how AI tools were used during SWE363 Assignment 4, as required by the course guidelines.

---

## Tools Used & Use Cases

| Tool | Role in this assignment |
|------|------------------------|
| **Claude (Anthropic)** | Architecture decisions, refactoring guidance, accessibility review, documentation outlines, debugging edge cases |
| **GitHub Copilot** | Inline completions for repetitive patterns (event listeners, ARIA attributes, CSS property values) |
| **Cursor** | Multi-file coordination — keeping HTML, CSS, and JS in sync while adding new components |

### Concrete examples

**1. Typing animation (Claude + Copilot)**  
I wanted a typing effect that respected `prefers-reduced-motion` and didn't cause layout shifts. Claude explained the recursive `setTimeout` pattern and helped me understand where to insert the reduced-motion check. Copilot completed the boilerplate `charIndex`/`deleting` logic after I sketched the structure. I added the variable delays (fast delete, slow type, long pause) manually to match the feel I wanted.

**2. IntersectionObserver for skill bars (Claude)**  
I asked Claude to explain `IntersectionObserver` — specifically how `threshold` and `unobserve` work. Claude gave a concise explanation and a short skeleton. I adapted it to match my HTML (`.skill-fill` elements with `data-fill` attributes) and added the fallback for browsers without `IntersectionObserver` myself.

**3. Keyboard shortcuts design (Claude)**  
Before implementing shortcuts, I asked Claude: "What keys should a portfolio site keyboard shortcut system use to avoid conflicts with browser shortcuts?" Claude pointed out that `Ctrl+*` and `Alt+*` are likely reserved by browsers or OS, and that bare letter keys are safe in non-input contexts. This led to the current design: `1–6` for navigation, `D` for dark mode, `T` for top, `?` for help.

**4. Print / resume CSS (Claude + manual)**  
I described the effect I wanted (all sections visible, no nav chrome, URLs appended to links). Claude suggested using `@media print` with `display: block !important` to override the tab-visibility system, and the `a[href]::after { content: " (" attr(href) ")"; }` trick for printing URLs. I tuned font sizes, margins, and which elements to hide after seeing the print preview in Chrome.

**5. Accessibility audit (Claude)**  
I pasted my HTML and asked for an accessibility review. Claude flagged: (a) the timeline should use `<ol>` not `<div>` since items have order, (b) error spans should have `role="alert"` not just a class, (c) the modal should have `aria-modal="true"` and return focus to the trigger on close. I implemented all three suggestions, verified them by tabbing through the page manually.

**6. Documentation drafts (Claude)**  
I used Claude to draft section headings and outline structure for `technical-documentation.md`. I rewrote every paragraph in my own words and verified each bullet against actual code behavior. The feature table and test checklist were entirely my own work, derived from manually testing the site.

---

## Benefits & Challenges

### Benefits

- **Reduced dead-end exploration.** When I was unsure which Web API to use for skill bars (`ResizeObserver` vs `IntersectionObserver` vs `getBoundingClientRect`), Claude explained the tradeoffs in about three paragraphs. That saved me experimenting with the wrong tool.
- **Better accessibility.** I would not have caught the `<ol>` vs `<div>` issue for the timeline on my own without significant research. AI acting as a "second reviewer" improved the final quality.
- **Faster boilerplate.** Copilot accelerated repetitive parts (ARIA attributes on six skill bars, form `aria-describedby` wiring) so I could focus on design decisions.

### Challenges

- **Over-engineering suggestions.** Claude often proposed separating code into multiple files or using a module bundler. I explicitly rejected these because the assignment requires a simple flat structure, and it sometimes took a few exchanges to get Claude to work within that constraint.
- **Context drift in long sessions.** In longer Cursor sessions, suggestions occasionally referenced a function from a previous session that no longer existed. I had to catch and discard stale suggestions.
- **Verifying print CSS.** AI-generated print styles need real browser testing — Chrome, Firefox, and Safari handle `@media print` slightly differently. I adjusted the rules after seeing the actual print preview; AI could not do this verification for me.

---

## Learning Outcomes

- **`IntersectionObserver`** — I now understand how it works (lazy observation, threshold, `unobserve`), when it is the right tool (visibility-triggered actions), and how to provide a graceful fallback.
- **Reduced-motion best practices** — I learned to check `window.matchMedia("(prefers-reduced-motion: reduce)")` in JavaScript (not just in CSS) for animations driven by JS timers, which is different from animations driven purely by CSS classes.
- **Modal accessibility pattern** — Proper `role="dialog"`, `aria-modal`, focus trapping (moving focus to the close button on open, returning focus on close) — these patterns are not obvious without guidance.
- **Print stylesheets** — `@media print` as a powerful tool to generate a clean resume view from a regular web page without a separate HTML file.
- **AI as a second reviewer, not an author** — The most valuable use was pasting my own code and asking "what did I miss?" rather than asking AI to write code from scratch.

---

## Responsible Use & Modifications

- Every AI suggestion was read, understood, and tested before being kept.
- All personal content (bio, project descriptions, timeline entries) is authentic — AI did not generate any personal claims or project details.
- The `GITHUB_USERNAME` constant points to my real GitHub account; the portfolio reflects my actual work.
- No classmate code was used or referenced.
- This report is an honest and complete record of AI involvement.

---

## What AI Was NOT Used For

- Choosing the visual design direction (carried forward and refined from earlier assignments).
- Writing personal content (bio, timeline, project descriptions).
- Final browser testing — I opened the site in Chrome and Firefox, tested every tab, broke the network connection to test error states, and resized to 375 px for mobile.
- Deciding what features to add — I read the Assignment 4 rubric and mapped each grading criterion to a specific feature independently.

---

## Reflection

Assignment 4 pushed me to think about what makes a portfolio "finished" versus just "functional." AI tools were most helpful when I had a clear goal but needed to know which browser API or CSS technique to use. They were least helpful when the decision was about personal taste, visual design, or verifying that something actually works as expected in a real browser.

The workflow I've settled into — **sketch → ask AI for the right tool → implement myself → ask AI for a review → verify manually** — felt productive and appropriate for this assignment. I came out understanding `IntersectionObserver`, print CSS, and modal accessibility much better than before.
