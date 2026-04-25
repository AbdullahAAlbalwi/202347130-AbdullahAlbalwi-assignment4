/**
 * Portfolio — Abdullah Albalwi — Assignment 4
 *
 * Features added beyond Assignment 3:
 *  - Typing animation in hero section
 *  - Animated skill-progress bars via IntersectionObserver
 *  - Hamburger mobile menu
 *  - Back-to-top button (shown after 300 px scroll)
 *  - Keyboard shortcuts (? to open, 1-6 for nav, D for theme, T for top, Esc to close)
 *  - Print / save-as-PDF support (opens browser print dialog)
 *  - Hero CTA buttons navigate to sections
 */

"use strict";

// ─── Config ────────────────────────────────────────────────────────────────
const GITHUB_USERNAME = "AbdullahAAlbalwi";

/** Projects data — update here to add or remove portfolio items. */
const projects = [
    {
        title: "Mqadi App",
        description: "A mobile app that compares grocery store prices for a filled shopping list, showing totals and saving tips per store.",
        category: "mobile",
        difficulty: "advanced",
        year: 2025,
        tags: ["Flutter", "Firebase", "Dart"],
        link: "#"
    },
    {
        title: "Mqadi Website",
        description: "Landing page for the Mqadi app including terms & conditions and privacy policy pages.",
        category: "web",
        difficulty: "beginner",
        year: 2026,
        tags: ["HTML", "CSS", "JavaScript"],
        link: "#"
    },
    {
        title: "Portfolio Website",
        description: "A personal portfolio website built from scratch across four iterative assignments, growing from static HTML to a full SPA with APIs.",
        category: "web",
        difficulty: "beginner",
        year: 2026,
        tags: ["HTML", "CSS", "JavaScript"],
        link: "#"
    },
    {
        title: "Budget Tracker",
        description: "A simple mobile app to track daily expenses and set monthly budgets with visual charts and export capability.",
        category: "mobile",
        difficulty: "beginner",
        year: 2024,
        tags: ["Flutter", "SQLite"],
        link: "#"
    }
];

// localStorage / sessionStorage keys
const LS_THEME      = "theme";
const LS_VISITOR    = "visitor-name";
const LS_SORT       = "project-sort";
const LS_DIFFICULTY = "project-difficulty";
const SS_VISIT_START = "visit-session-start";

// ─── Sections in navigation order ──────────────────────────────────────────
const SECTION_IDS = ["about", "timeline", "projects", "quote", "github", "contact"];

// ─── Session visit timer ────────────────────────────────────────────────────
(function initVisitTimer() {
    let start = sessionStorage.getItem(SS_VISIT_START);
    if (!start) {
        start = String(Date.now());
        sessionStorage.setItem(SS_VISIT_START, start);
    }
    const startMs = parseInt(start, 10);
    const el = document.getElementById("visit-timer");

    function fmt(ms) {
        const s = Math.floor(ms / 1000);
        const m = Math.floor(s / 60);
        const rem = s % 60;
        return m + ":" + (rem < 10 ? "0" : "") + rem;
    }

    function tick() {
        if (el) el.textContent = "You've been here " + fmt(Date.now() - startMs) + " (this tab).";
    }

    tick();
    setInterval(tick, 1000);
})();

// ─── Theme ──────────────────────────────────────────────────────────────────
const themeToggle = document.getElementById("theme-toggle");
const themeIcon   = themeToggle.querySelector(".theme-icon");
const htmlEl      = document.documentElement;

function applyTheme(theme) {
    htmlEl.setAttribute("data-theme", theme);
    themeIcon.textContent = theme === "dark" ? "☀" : "☾";
    themeToggle.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
    localStorage.setItem(LS_THEME, theme);
}

const savedTheme = localStorage.getItem(LS_THEME);
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
applyTheme(savedTheme === "dark" || (!savedTheme && prefersDark) ? "dark" : "light");

themeToggle.addEventListener("click", () => {
    applyTheme(htmlEl.getAttribute("data-theme") === "dark" ? "light" : "dark");
});

// ─── Navigation ─────────────────────────────────────────────────────────────
const navButtons = document.querySelectorAll(".nav-btn");
const sections   = document.querySelectorAll(".section");

let quoteFetched  = false;
let githubFetched = false;

function showSection(id) {
    if (!SECTION_IDS.includes(id)) return;

    navButtons.forEach(b => {
        b.classList.toggle("active", b.dataset.section === id);
    });

    sections.forEach(sec => {
        sec.classList.remove("active", "fade-in");
    });

    const target = document.getElementById(id);
    if (!target) return;

    target.classList.add("active");
    void target.offsetWidth; // force reflow so animation replays
    target.classList.add("fade-in");

    // Close hamburger on navigate
    closeHamburger();

    // Lazy-load API data
    if (id === "quote"  && !quoteFetched)  fetchQuote();
    if (id === "github" && !githubFetched) fetchGithubRepos();

    // Animate skills when About becomes visible
    if (id === "about") animateVisibleSkills();
}

navButtons.forEach(btn => {
    btn.addEventListener("click", () => showSection(btn.dataset.section));
});

// Hero CTA buttons
document.querySelectorAll("[data-goto]").forEach(btn => {
    btn.addEventListener("click", () => showSection(btn.dataset.goto));
});

// ─── Greeting ───────────────────────────────────────────────────────────────
function setGreeting() {
    const el = document.getElementById("greeting");
    if (!el) return;

    const h = new Date().getHours();
    const word = h < 12 ? "Good Morning" : h < 18 ? "Good Afternoon" : "Good Evening";
    const name = localStorage.getItem(LS_VISITOR);
    el.textContent = name ? word + ", " + name + "!" : word + "!";
}

setGreeting();

// ─── Typing animation ───────────────────────────────────────────────────────
(function initTyping() {
    const phrases = [
        "CS Student at KFUPM",
        "Mobile App Developer",
        "Web Developer",
        "Flutter Enthusiast",
        "Aspiring Entrepreneur"
    ];

    const el = document.getElementById("typing-text");
    if (!el) return;

    // Respect reduced-motion: just show the first phrase statically
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        el.textContent = phrases[0];
        return;
    }

    let phraseIndex = 0;
    let charIndex   = 0;
    let deleting    = false;

    function tick() {
        const phrase = phrases[phraseIndex];

        if (deleting) {
            charIndex--;
            el.textContent = phrase.slice(0, charIndex);
        } else {
            charIndex++;
            el.textContent = phrase.slice(0, charIndex);
        }

        let delay = deleting ? 55 : 90;

        if (!deleting && charIndex === phrase.length) {
            delay = 1800; // pause at end
            deleting = true;
        } else if (deleting && charIndex === 0) {
            deleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            delay = 300;
        }

        setTimeout(tick, delay);
    }

    tick();
})();

// ─── Skill progress bars (IntersectionObserver) ─────────────────────────────
function animateVisibleSkills() {
    const fills = document.querySelectorAll(".skill-fill");
    if (!fills.length) return;

    if (!("IntersectionObserver" in window)) {
        // Fallback: set widths immediately
        fills.forEach(f => { f.style.width = (f.dataset.fill || 0) + "%"; });
        return;
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.width = (entry.target.dataset.fill || 0) + "%";
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    fills.forEach(f => observer.observe(f));
}

// Animate immediately if About is the visible section on load
if (document.getElementById("about").classList.contains("active")) {
    // Short delay lets the browser paint first
    setTimeout(animateVisibleSkills, 200);
}

// ─── Hamburger menu ──────────────────────────────────────────────────────────
const hamburger = document.getElementById("hamburger");
const navLinksEl = document.getElementById("nav-links");

function closeHamburger() {
    hamburger.setAttribute("aria-expanded", "false");
    navLinksEl.classList.remove("open");
}

hamburger.addEventListener("click", () => {
    const expanded = hamburger.getAttribute("aria-expanded") === "true";
    hamburger.setAttribute("aria-expanded", String(!expanded));
    navLinksEl.classList.toggle("open", !expanded);
});

// Close menu when clicking outside
document.addEventListener("click", (e) => {
    if (!hamburger.contains(e.target) && !navLinksEl.contains(e.target)) {
        closeHamburger();
    }
});

// ─── Back to top ─────────────────────────────────────────────────────────────
const backToTopBtn = document.getElementById("back-to-top");

function updateBackToTop() {
    backToTopBtn.hidden = window.scrollY < 300;
}

window.addEventListener("scroll", updateBackToTop, { passive: true });
updateBackToTop();

backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

// ─── Print / Resume ──────────────────────────────────────────────────────────
document.getElementById("print-btn").addEventListener("click", () => {
    window.print();
});

// ─── Keyboard shortcuts ──────────────────────────────────────────────────────
const modalOverlay = document.getElementById("modal-overlay");
const modalClose   = document.getElementById("modal-close");
const shortcutsTrigger = document.getElementById("shortcuts-trigger");

function openModal() {
    modalOverlay.hidden = false;
    modalOverlay.classList.add("is-open");
    modalOverlay.style.display = "flex";
    modalClose.focus();
}

function closeModal() {
    modalOverlay.hidden = true;
    modalOverlay.classList.remove("is-open");
    modalOverlay.style.display = "none";
    if (shortcutsTrigger) shortcutsTrigger.focus();
}

shortcutsTrigger.addEventListener("click", openModal);
modalClose.addEventListener("click", closeModal);
modalOverlay.addEventListener("click", (e) => {
    if (e.target === modalOverlay) closeModal();
});

const sectionKeys = { "1": "about", "2": "timeline", "3": "projects", "4": "quote", "5": "github", "6": "contact" };

document.addEventListener("keydown", (e) => {
    // Don't intercept shortcuts when typing in inputs
    if (e.target.matches("input, textarea, select")) return;

    const key = e.key.toUpperCase();

    if (e.key === "?" || e.key === "/") {
        e.preventDefault();
        modalOverlay.hidden ? openModal() : closeModal();
        return;
    }

    if (e.key === "Escape" && !modalOverlay.hidden) {
        e.preventDefault();
        closeModal();
        return;
    }

    if (!modalOverlay.hidden) return; // Don't navigate while modal is open

    if (sectionKeys[e.key]) {
        e.preventDefault();
        showSection(sectionKeys[e.key]);
        return;
    }

    if (key === "D") {
        e.preventDefault();
        applyTheme(htmlEl.getAttribute("data-theme") === "dark" ? "light" : "dark");
        return;
    }

    if (key === "T") {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
    }
});

// ─── Projects: filter, search, sort ─────────────────────────────────────────
const projectsGrid = document.getElementById("projects-grid");
const noProjectsMsg = document.getElementById("no-projects");
const sortSelect    = document.getElementById("project-sort");
const searchInput   = document.getElementById("project-search");

let activeFilter    = "all";
let activeDifficulty = localStorage.getItem(LS_DIFFICULTY) || "all";

const savedSort = localStorage.getItem(LS_SORT);
if (savedSort && ["year-desc","year-asc","title-asc"].includes(savedSort)) {
    sortSelect.value = savedSort;
}

function sortProjects(list, mode) {
    const copy = list.slice();
    if (mode === "year-desc") {
        copy.sort((a,b) => b.year - a.year || a.title.localeCompare(b.title));
    } else if (mode === "year-asc") {
        copy.sort((a,b) => a.year - b.year || a.title.localeCompare(b.title));
    } else {
        copy.sort((a,b) => a.title.localeCompare(b.title));
    }
    return copy;
}

function renderProjects() {
    const searchLower = searchInput.value.trim().toLowerCase();
    const sortMode    = sortSelect.value;

    let filtered = projects.filter(p => {
        const matchCat  = activeFilter === "all" || p.category === activeFilter;
        const matchDiff = activeDifficulty === "all" || p.difficulty === activeDifficulty;
        const matchSearch = !searchLower
            || p.title.toLowerCase().includes(searchLower)
            || p.description.toLowerCase().includes(searchLower)
            || p.tags.some(t => t.toLowerCase().includes(searchLower));
        return matchCat && matchDiff && matchSearch;
    });

    filtered = sortProjects(filtered, sortMode);

    // Build cards
    projectsGrid.innerHTML = "";
    noProjectsMsg.hidden = filtered.length > 0;

    filtered.forEach((p, i) => {
        const card = document.createElement("div");
        card.className = "project-card";
        card.setAttribute("role", "listitem");
        card.style.animation = `fadeIn 0.4s ease ${i * 0.08}s both`;

        const icon = p.category === "mobile" ? "📱" : "🌐";
        const diffLabel = p.difficulty === "advanced" ? "Advanced" : "Beginner";
        const tagsHTML = p.tags.map(t => `<span class="project-tag">${t}</span>`).join("");

        card.innerHTML = `
            <div class="project-card-header">
                <h3>${p.title}</h3>
                <span class="project-category-icon" aria-hidden="true">${icon}</span>
            </div>
            <div class="project-meta">
                <span>${p.year}</span>
                <span aria-hidden="true">·</span>
                <span class="difficulty-badge difficulty-${p.difficulty}">${diffLabel}</span>
            </div>
            <p>${p.description}</p>
            <div class="project-tags">${tagsHTML}</div>
        `;
        projectsGrid.appendChild(card);
    });
}

renderProjects();

// Category filter buttons
document.querySelectorAll(".filter-btn:not(.difficulty-btn)").forEach(btn => {
    btn.addEventListener("click", () => {
        document.querySelectorAll(".filter-btn:not(.difficulty-btn)").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        activeFilter = btn.dataset.filter;
        renderProjects();
    });
});

// Difficulty filter buttons
document.querySelectorAll(".difficulty-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.difficulty === activeDifficulty);
    btn.addEventListener("click", () => {
        document.querySelectorAll(".difficulty-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        activeDifficulty = btn.dataset.difficulty;
        localStorage.setItem(LS_DIFFICULTY, activeDifficulty);
        renderProjects();
    });
});

searchInput.addEventListener("input", renderProjects);

sortSelect.addEventListener("change", () => {
    localStorage.setItem(LS_SORT, sortSelect.value);
    renderProjects();
});

// ─── Shared API UI helper ────────────────────────────────────────────────────
function setApiState({ loader, error, contentNodes, empty, retryBtn, loading }) {
    if (loader) loader.hidden = !loading;
    if (error) {
        if (loading) error.textContent = "";
        error.hidden = loading || !error.textContent;
    }
    if (empty) empty.hidden = true;
    if (retryBtn) retryBtn.hidden = loading;
    (contentNodes || []).forEach(n => { if (n) n.hidden = loading; });
}

// ─── Quote API ───────────────────────────────────────────────────────────────
async function fetchQuote() {
    const loader     = document.getElementById("quote-loader");
    const quoteText  = document.getElementById("quote-text");
    const quoteAuthor = document.getElementById("quote-author");
    const quoteError = document.getElementById("quote-error");
    const newQuoteBtn = document.getElementById("new-quote-btn");

    setApiState({ loader, error: quoteError, contentNodes: [quoteText, quoteAuthor], retryBtn: newQuoteBtn, loading: true });
    quoteText.textContent = "";
    quoteAuthor.textContent = "";

    try {
        const res = await fetch("https://dummyjson.com/quotes/random");
        if (!res.ok) throw new Error("Failed to load quote. Please try again.");

        const data = await res.json();
        quoteText.textContent  = data.quote;
        quoteAuthor.textContent = "— " + data.author;

        setApiState({ loader, error: quoteError, contentNodes: [quoteText, quoteAuthor], retryBtn: newQuoteBtn, loading: false });
        newQuoteBtn.hidden = false;
        newQuoteBtn.textContent = "Get New Quote";

        // Re-animate the quote text
        quoteText.classList.remove("fade-in");
        void quoteText.offsetWidth;
        quoteText.classList.add("fade-in");

        quoteFetched = true;
    } catch (err) {
        setApiState({ loader, error: quoteError, contentNodes: [quoteText, quoteAuthor], retryBtn: newQuoteBtn, loading: false });
        quoteError.textContent = err.message || "Something went wrong. Check your connection.";
        quoteError.hidden = false;
        newQuoteBtn.hidden = false;
        newQuoteBtn.textContent = "Try Again";
    }
}

document.getElementById("new-quote-btn").addEventListener("click", fetchQuote);

// ─── GitHub API ──────────────────────────────────────────────────────────────
async function fetchGithubRepos() {
    const loader    = document.getElementById("github-loader");
    const errEl     = document.getElementById("github-error");
    const listEl    = document.getElementById("github-list");
    const emptyEl   = document.getElementById("github-empty");
    const retryBtn  = document.getElementById("github-retry-btn");

    errEl.textContent = "";
    setApiState({ loader, error: errEl, contentNodes: [listEl], empty: emptyEl, retryBtn, loading: true });
    listEl.innerHTML = "";

    try {
        const url = `https://api.github.com/users/${encodeURIComponent(GITHUB_USERNAME)}/repos?per_page=10&sort=updated`;
        const res = await fetch(url);

        if (res.status === 403) throw new Error("GitHub rate limit reached. Try again in ~1 hour, or open the site via a local server.");
        if (!res.ok)            throw new Error("Could not load repositories. Check your connection.");

        const repos = await res.json();
        loader.hidden = true;
        retryBtn.hidden = false;
        retryBtn.textContent = "Refresh";

        if (!Array.isArray(repos) || repos.length === 0) {
            emptyEl.hidden = false;
        } else {
            listEl.hidden = false;
            repos.forEach(repo => {
                const li   = document.createElement("li");
                const info = document.createElement("div");
                info.className = "github-repo-info";

                const link = document.createElement("a");
                link.href = repo.html_url;
                link.textContent = repo.name;
                link.rel = "noopener noreferrer";
                link.target = "_blank";

                if (repo.description) {
                    const desc = document.createElement("p");
                    desc.className = "github-description";
                    desc.textContent = repo.description;
                    info.appendChild(link);
                    info.appendChild(desc);
                } else {
                    info.appendChild(link);
                }

                const meta = document.createElement("span");
                meta.className = "github-meta";
                meta.textContent = repo.language || "—";

                li.appendChild(info);
                li.appendChild(meta);
                listEl.appendChild(li);
            });
        }

        githubFetched = true;
    } catch (e) {
        loader.hidden = true;
        errEl.textContent = e.message || "Request failed.";
        errEl.hidden = false;
        retryBtn.hidden = false;
        retryBtn.textContent = "Try Again";
        githubFetched = true;
    }
}

document.getElementById("github-retry-btn").addEventListener("click", () => {
    githubFetched = false;
    fetchGithubRepos();
});

// ─── Contact form ─────────────────────────────────────────────────────────────
const contactForm  = document.getElementById("contact-form");
const formSuccess  = document.getElementById("form-success");

function validateField(inputEl, errorId, rules) {
    const val = inputEl.value.trim();
    const errEl = document.getElementById(errorId);
    let msg = "";

    for (const rule of rules) {
        if (!rule.test(val)) { msg = rule.message; break; }
    }

    inputEl.classList.toggle("invalid", msg !== "");
    inputEl.classList.toggle("valid",   msg === "");
    if (errEl) errEl.textContent = msg;
    return msg === "";
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const fieldRules = {
    name:    [{ test: v => v !== "",        message: "Please enter your name."                          },
              { test: v => v.length >= 2,   message: "Name must be at least 2 characters."             }],
    email:   [{ test: v => v !== "",        message: "Please enter your email address."                 },
              { test: v => EMAIL_RE.test(v), message: "Please enter a valid email (e.g., you@example.com)." }],
    message: [{ test: v => v !== "",        message: "Please write a message."                          },
              { test: v => v.length >= 10,  message: "Message should be at least 10 characters."       }]
};

contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const nameInput    = document.getElementById("name");
    const emailInput   = document.getElementById("email");
    const messageInput = document.getElementById("message");

    const valid =
        validateField(nameInput,    "name-error",    fieldRules.name)   &
        validateField(emailInput,   "email-error",   fieldRules.email)  &
        validateField(messageInput, "message-error", fieldRules.message);

    if (!valid) return;

    // Persist the visitor's name for personalized greeting
    localStorage.setItem(LS_VISITOR, nameInput.value.trim());
    setGreeting();

    contactForm.hidden = true;
    formSuccess.hidden = false;

    setTimeout(() => {
        contactForm.reset();
        contactForm.hidden = false;
        formSuccess.hidden = true;
        document.querySelectorAll(".valid").forEach(el => el.classList.remove("valid"));
    }, 4500);
});

// Live validation: clear error as user types
["name","email","message"].forEach(id => {
    const field = document.getElementById(id);
    if (!field) return;
    field.addEventListener("input", () => {
        if (!field.classList.contains("invalid")) return;
        validateField(field, id + "-error", fieldRules[id]);
    });
});
