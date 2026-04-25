# 202347130 — Abdullah Albalwi — Assignment 4

## Project Description

This is the **final iteration** of a personal portfolio website for SWE363 Assignment 4. It builds on Assignments 1–3 and delivers a polished, feature-complete single-page application with:

- **Typing animation** in the hero section cycling through personal taglines
- **Animated skill-progress bars** triggered by IntersectionObserver when they scroll into view
- **Experience timeline** documenting education and projects
- **Projects pipeline** — category filter, difficulty filter, live keyword search, and sort (preferences persisted in `localStorage`)
- **Daily Inspiration** — random quotes from DummyJSON API with error handling and retry
- **GitHub Repositories** — live list from the GitHub REST API with descriptions and languages
- **Contact form** — client-side validation with real-time feedback and personalized greeting
- **Dark / light theme** — respects `prefers-color-scheme` on first visit; persisted in `localStorage`
- **Mobile-friendly** — responsive hamburger menu at ≤680 px
- **Keyboard shortcuts** — press `?` to see the full list (1–6 for navigation, D for theme, T for top)
- **Print / Resume** — "Resume" button opens the browser print dialog with a clean, CSS-formatted resume layout
- **Accessibility** — skip link, ARIA landmarks, `role="progressbar"`, `role="dialog"`, focus management, `:focus-visible` outlines, `prefers-reduced-motion` support

No build tools or package manager required. Pure HTML, CSS, and JavaScript.

---

## Setup Instructions

### Option 1 — Direct Open

1. Clone or download this repository.
2. Double-click `index.html` to open in your default browser.
3. ⚠ External API calls (Quote and GitHub tabs) may be blocked by the browser over `file://`. Use Option 2 or 3 for full functionality.

### Option 2 — Python Local Server (recommended)

1. Open a terminal in the project root folder.
2. Run:

   ```bash
   python -m http.server 8000
   ```

3. Open `http://localhost:8000` in your browser.

### Option 3 — VS Code Live Server

1. Install the **Live Server** extension in VS Code.
2. Right-click `index.html` → **Open with Live Server**.

---

## Folder Structure

```
202347130-AbdullahAlbalwi-assignment4/
├── README.md
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── script.js
├── assets/
│   └── images/
│       └── avatar.svg
├── docs/
│   ├── ai-usage-report.md
│   └── technical-documentation.md
├── presentation/
│   ├── slides.html              ← open in browser then print to PDF
│   └── README-video.md
└── .gitignore
```

---

## Live Deployment (GitHub Pages)

1. Push this repository to a public GitHub repo named `202347130-AbdullahAlbalwi-assignment4`.
2. Go to **Settings → Pages → Build and deployment**.
3. Source: **Deploy from a branch** → branch: **main** → folder: **/ (root)**.
4. Your live URL will appear in the Pages settings panel, typically:

   ```
   https://<your-github-username>.github.io/202347130-AbdullahAlbalwi-assignment4/
   ```

---

## Key Configuration

If you fork this project, update the GitHub username constant at the top of `js/script.js`:

```js
const GITHUB_USERNAME = "AbdullahAAlbalwi";
```

---

## AI Usage Summary

AI tools (Claude, GitHub Copilot, Cursor) were used throughout development for:

- Architecture and API choices (IntersectionObserver, keyboard shortcut key selection, print CSS)
- Accessibility review (modal focus management, ARIA roles, `role="alert"` on error spans)
- Documentation structure and outline

All suggestions were reviewed, tested in the browser, and adapted to fit the project. No AI-generated personal content was used. Full details are in [`docs/ai-usage-report.md`](docs/ai-usage-report.md).

---

## Technologies Used

| Technology | Purpose |
|-----------|---------|
| HTML5 | Semantic structure, ARIA attributes |
| CSS3 | Custom Properties, Flexbox, Grid, Animations, `@media print` |
| Vanilla JavaScript (ES6+) | SPA navigation, APIs, IntersectionObserver, localStorage |
| [DummyJSON Quotes API](https://dummyjson.com/docs/quotes) | Random inspirational quotes |
| [GitHub REST API](https://docs.github.com/en/rest/repos/repos#list-repositories-for-a-user) | Public repository list |

---

## What's New in Assignment 4 (vs Assignment 3)

| Feature | Assignment 3 | Assignment 4 |
|---------|-------------|-------------|
| Hero section | Basic greeting + about text | Typing animation, CTA buttons, visual avatar |
| Skills | Tag pills | Animated progress bars with IntersectionObserver |
| Timeline | ✗ | ✓ Education & experience timeline |
| Mobile menu | Wrapping nav links | Hamburger with animated toggle |
| Keyboard shortcuts | ✗ | ✓ Full shortcut system with help modal |
| Print / Resume | ✗ | ✓ `@media print` resume layout |
| Back to top | ✗ | ✓ Fixed button, visible after 300 px scroll |
| Skip link | ✗ | ✓ Accessible skip-to-content |
| Form validation | Inline validation | ARIA `describedby` wiring, `role="alert"` |
| Documentation | README + 2 docs | README + 2 docs + presentation slides |
