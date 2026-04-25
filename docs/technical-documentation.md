# Technical Documentation — Assignment 4

**Project:** Personal Portfolio Web Application  
**Course:** SWE363 — Web Engineering  
**Student:** Abdullah Albalwi (202347130)  
**Date:** April 2026

---

## 1. Project Overview

This is the final iteration of a personal portfolio website developed across four SWE363 assignments. Each assignment built on the previous:

| Assignment | Focus |
|------------|-------|
| 1 | Semantic HTML structure & accessibility |
| 2 | CSS styling, Flexbox/Grid, dark/light theme |
| 3 | JavaScript interactivity, external APIs, localStorage |
| 4 | Final polish: typing animation, skill bars, timeline, mobile hamburger menu, keyboard shortcuts, print resume |

The site is a single-page application (SPA) built with **vanilla HTML, CSS, and JavaScript** — no frameworks or build tools required.

---

## 2. Architecture

### File Structure

```
202347130-AbdullahAlbalwi-assignment4/
├── index.html               # Single HTML entry point
├── css/
│   └── styles.css           # All styles (design tokens, layout, components, print)
├── js/
│   └── script.js            # All JavaScript (navigation, APIs, animations, UX)
├── assets/
│   └── images/
│       └── avatar.svg       # Inline SVG avatar illustration
├── docs/
│   ├── ai-usage-report.md
│   └── technical-documentation.md  ← this file
├── presentation/
│   ├── slides.html          # HTML slides (print to PDF for submission)
│   └── README-video.md      # Instructions for the demo video
└── .gitignore
```

### Technology Stack

| Layer | Technology |
|-------|-----------|
| Markup | HTML5 (semantic elements, ARIA attributes) |
| Styling | CSS3 (Custom Properties, Flexbox, Grid, Animations, `@media print`) |
| Logic | Vanilla JavaScript ES6+ (no frameworks) |
| APIs | [DummyJSON Quotes](https://dummyjson.com/docs/quotes), [GitHub REST API](https://docs.github.com/en/rest) |
| Storage | `localStorage` (preferences), `sessionStorage` (visit timer) |

---

## 3. Feature Details

### 3.1 Navigation (Tab-based SPA)

`showSection(id)` hides all sections and shows the requested one. It:
- Removes `active` from all `.nav-btn` elements and adds it to the matching button.
- Strips `.active` and `.fade-in` classes from all sections, then adds them to the target (with a forced reflow via `void el.offsetWidth` so the CSS animation replays on repeat visits).
- Lazily fetches API data: Quote and GitHub tabs fire their fetch only on first open.

### 3.2 Typing Animation

A recursive `setTimeout` loop cycles through an array of phrases (e.g., "CS Student at KFUPM", "Mobile App Developer"). It types forward character by character, pauses, then deletes backward. When `prefers-reduced-motion: reduce` is detected, the first phrase is shown statically.

### 3.3 Animated Skill Bars

Each `.skill-fill` starts at `width: 0`. An `IntersectionObserver` watches each bar and sets `width` to the value in `data-fill` when it enters the viewport, triggering a CSS `transition: width 1s cubic-bezier(...)` animation. Falls back to immediate assignment if the browser lacks `IntersectionObserver`.

### 3.4 Projects Pipeline

Filter chain (applied in order): **category filter → difficulty filter → keyword search → sort**.

- Category and difficulty filters are button toggles (only one active per group).
- The search input fires on every `input` event.
- Sort preference is persisted in `localStorage`.
- Difficulty preference is persisted in `localStorage`.
- Each rendered card has a staggered `animation-delay` for a cascade effect.

### 3.5 External APIs

#### DummyJSON Quotes (`https://dummyjson.com/quotes/random`)
- Fetched lazily on first visit to the "Inspiration" tab.
- Shows a loading spinner, then the quote/author, with a "Get New Quote" button.
- Error states show a styled message and a "Try Again" button.

#### GitHub REST API (`/users/:username/repos`)
- Fetches up to 10 public repos sorted by `updated` for `GITHUB_USERNAME`.
- Handles 403 (rate limit) with a specific user message.
- Shows repository names, descriptions, and primary language.

#### Shared API State Helper (`setApiState`)
Centralises the show/hide logic for loaders, error messages, content nodes, and retry buttons — used by both the Quote and GitHub sections to avoid duplication.

### 3.6 Session Visit Timer

`sessionStorage` stores the tab-open timestamp once. A `setInterval` running every second formats elapsed time as `m:ss` and updates the `#visit-timer` element. Resets automatically when the browser tab is closed (sessionStorage scope).

### 3.7 Dark / Light Theme

- On first load, respects `prefers-color-scheme` via `window.matchMedia`.
- Manual toggle persisted in `localStorage`.
- Applied via `data-theme="dark"` on `<html>`, which switches all CSS Custom Property values defined in `:root` and `[data-theme="dark"]`.

### 3.8 Contact Form

Client-side validation on submit using a `fieldRules` map. Each rule has a `test` function and a `message` string. Rules run in order; the first failure stops evaluation for that field. Valid/invalid state is reflected by CSS classes (green/red borders). The visitor's name is stored in `localStorage` and used to personalise the greeting on the About tab. The form resets after 4.5 s with a success message.

### 3.9 Keyboard Shortcuts

- `?` — open/close help modal
- `1–6` — navigate to the six sections
- `D` — toggle dark/light mode
- `T` — scroll to top
- `Esc` — close modal

Shortcuts are blocked when focus is inside an `<input>`, `<textarea>`, or `<select>` to avoid interfering with typing.

### 3.10 Print / Resume

Clicking "Resume" calls `window.print()`. `@media print` rules hide navigation, buttons, and API controls, and force all sections visible in a clean, page-friendly layout. The footer link URL is appended via `a[href]::after { content: " (" attr(href) ")"; }`.

### 3.11 Mobile Hamburger Menu

Hidden on viewports wider than 680 px. The hamburger button toggles `aria-expanded` and the `.open` class on `#nav-links`. A document-level click listener closes the menu when the user taps outside. Navigating to a section also closes the menu.

---

## 4. Accessibility

| Feature | Implementation |
|---------|---------------|
| Skip link | `.skip-link` scrolls to `#main-content` on keyboard focus |
| ARIA landmark roles | `<nav>`, `<main>`, `<footer>`, `role="dialog"` on modal |
| Focus management | Modal sets focus to close button on open; returns to trigger on close |
| Live regions | `aria-live="polite"` on greeting, visit timer, typing text |
| `role="alert"` | On API error paragraphs and form error spans |
| Progress bars | `role="progressbar"` with `aria-valuenow/min/max` and `aria-label` |
| Focus ring | `:focus-visible` outline for keyboard users (not shown on mouse click) |
| Reduced motion | Typing animation becomes static; all CSS transitions and keyframe animations disabled via `@media (prefers-reduced-motion: reduce)` |
| Semantic markup | `<blockquote>`, `<ol>` for timeline, `<ul>` for GitHub list, `<kbd>` for keys |

---

## 5. Performance Notes

- **No external CSS/JS dependencies** — zero network requests for scripts or styles.
- **Avatar SVG** is inlined; no separate image download.
- **API calls are lazy** — fetched only when the user opens the relevant tab (not on page load).
- **Animation** uses `transform` and `opacity` (compositor-friendly) wherever possible.
- **`loading="eager"`** on the avatar (above the fold); would be `lazy` for below-fold images.

---

## 6. Browser Compatibility

Tested and expected to work in:

| Browser | Version |
|---------|---------|
| Chrome  | 90+ |
| Firefox | 88+ |
| Safari  | 14+ |
| Edge    | 90+ |
| Samsung Internet | 15+ |

**Polyfills / graceful degradation:**
- `IntersectionObserver` — falls back to immediate width assignment for skill bars.
- CSS Custom Properties — all modern browsers support them; older IE not targeted.

---

## 7. Manual Test Checklist

Run these checks before submission:

### Navigation
- [ ] All six nav buttons activate the correct section and update the active highlight.
- [ ] Keyboard shortcuts 1–6 navigate correctly.
- [ ] Mobile view (≤680 px) shows the hamburger; tapping it opens/closes the nav.

### About
- [ ] Typing animation cycles through phrases (or shows first phrase statically on reduced-motion).
- [ ] Skill bars animate when the section becomes visible.
- [ ] Visit timer counts up every second.
- [ ] Greeting changes with time of day.

### Timeline
- [ ] Four entries render with dates, titles, org names, and descriptions.
- [ ] Card hover lifts slightly.

### Projects
- [ ] Category filter (All / Mobile / Web) works.
- [ ] Difficulty filter works independently of category.
- [ ] Search filters by title, description, and tags.
- [ ] Sort changes card order; preference persists on refresh.
- [ ] Empty state message shows when no projects match.
- [ ] Removing the search query restores all matching projects.

### Inspiration (Quote)
- [ ] Loading spinner shows briefly.
- [ ] Quote and author appear.
- [ ] "Get New Quote" fetches a new one.
- [ ] Disconnect network → error message and "Try Again" appear.

### GitHub
- [ ] Repositories load with names, optional descriptions, and language.
- [ ] "Refresh" button reloads the list.
- [ ] Rate-limit error shows a specific, helpful message.

### Contact
- [ ] Submitting empty form shows errors on all fields.
- [ ] Invalid email format shows a specific error.
- [ ] Short message (<10 chars) shows a specific error.
- [ ] Valid submission shows success message and resets form after 4.5 s.
- [ ] After submission, the About greeting includes the submitted name.
- [ ] Inline validation clears errors as the user corrects input.

### UX / Polish
- [ ] Dark/light toggle (button and keyboard `D`) persists after refresh.
- [ ] `?` key opens the shortcuts modal; `Esc` closes it.
- [ ] "Resume" button opens the print dialog with a clean layout.
- [ ] Back-to-top button appears after scrolling 300 px and scrolls smoothly.
- [ ] Skip link appears on first Tab key press and focuses `#main-content`.

---

## 8. Deployment (GitHub Pages)

1. Push the repository to a public GitHub repo named `202347130-AbdullahAlbalwi-assignment4`.
2. In the repo: **Settings → Pages → Build and deployment → Deploy from branch → main → / (root)**.
3. The live URL will be: `https://<username>.github.io/202347130-AbdullahAlbalwi-assignment4/`
4. GitHub Pages serves static files directly — no additional configuration needed.
