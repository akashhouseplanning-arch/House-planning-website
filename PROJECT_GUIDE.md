# Akash House Planning — Project Guide & AI Context

> **Purpose of this file:** Give this `PROJECT_GUIDE.md` to any AI assistant or developer so they can immediately understand the entire project structure, tech stack, architecture, styling system, data flow, and how to manage or extend it.

---

## 1. Project Overview

- **Brand / Business:** Akash House Planning (`2D Plans & 3D Elevations`, `5D Design`, and site-ready drawings)
- **Type:** Single-page scrolling portfolio & service showcase website (built with React + Vite + GSAP)
- **WhatsApp Contact:** `+91 9171780508` (configured in `src/data/contactDetails.js`)
- **Project Root:** `d:\Projects\houseplanning-All\house-planing`

---

## 2. Tech Stack & Scripts

Defined in `package.json`:

- **Framework:** React `^19.2.8` (`react`, `react-dom`)
- **Build Tool:** Vite `^8.2.0` with `@vitejs/plugin-react`
- **Animations:** GSAP `^3.15.1` (`gsap` + `ScrollTrigger`)
- **Linting:** ESLint `^10.8.0` (`@eslint/js`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`)

### Commands
```bash
npm install      # Install dependencies
npm run dev      # Start Vite dev server (local development)
npm run build    # Production build (outputs to dist/)
npm run preview  # Preview production build locally
npm run lint     # Run ESLint across the project
```

> **Note:** Node.js & `npm` must be installed and available in `PATH` to run these commands.

---

## 3. Directory & File Structure

```text
house-planing/
├── index.html                  # HTML entry point, meta tags, theme-color (#102b52), title
├── package.json                # Dependencies and npm scripts
├── vite.config.js              # Vite configuration (@vitejs/plugin-react)
├── eslint.config.js            # ESLint rules
├── public/                     # Static public assets
└── src/
    ├── main.jsx                # React root mount + sets document.title
    ├── App.jsx                 # Main shell: navigation state, GSAP animations, section layout
    │
    ├── pages/                  # Page sections rendered sequentially in App.jsx
    │   ├── Home.jsx            # Hero section, stats, intro, scroll cue
    │   ├── About.jsx           # About Akash House Planning
    │   ├── Services.jsx        # Services offered
    │   ├── Projects.jsx        # Featured plans & project showcase
    │   ├── Insights.jsx        # Blog / insights articles
    │   ├── Experience.jsx      # Timeline / experience & capabilities
    │   ├── Contact.jsx         # Contact section & form
    │   └── Legal.jsx           # Legal / terms / privacy section (rendered below <main>)
    │
    ├── components/
    │   ├── layout/
    │   │   ├── Header.jsx      # Top navigation bar + mobile menu toggle + scroll state
    │   │   └── Footer.jsx      # Site footer
    │   ├── contact/
    │   │   ├── ContactForm.jsx             # Contact form component
    │   │   ├── FirstScrollContactPopup.jsx # Popup triggered once on first user scroll
    │   │   └── WhatsAppMessage.jsx         # WhatsApp CTA / message helper
    │   └── common/
    │       ├── Icon.jsx        # Reusable icon component
    │       └── SectionHead.jsx # Reusable section heading component
    │
    ├── data/                   # Content & configuration data (easy to edit without touching JSX)
    │   ├── navigation.js       # Ordered list of section IDs: ['home', 'about', 'services', 'projects', 'insights', 'experience', 'contact']
    │   ├── contactDetails.js   # whatsappPhone ('919171780508') & getWhatsAppUrl(message)
    │   ├── services.js         # Services list data
    │   ├── projects.js         # Projects / floor plans data
    │   ├── blogPosts.js        # Insights / blog posts data
    │   └── experience.js       # Experience timeline data
    │
    ├── assets/                 # Local images imported in components
    │   ├── akash-house-planning-logo.png
    │   ├── featured-2d-floor-plan.png
    │   └── house-hero.png
    │
    └── *.css                   # Modular CSS files imported in App.jsx & main.jsx
        ├── index.css           # Base global styles (imported in main.jsx)
        ├── App.css             # Core app layout styles
        ├── brand.css           # Brand colors & identity tokens
        ├── theme-midnight.css  # Midnight theme overrides
        ├── typography.css      # Font & text hierarchy
        ├── header-scroll.css   # Header scrolled state styles
        ├── header-polish.css   # Header refinements
        ├── cta.css             # Call-to-action button/band styles
        ├── popup.css           # FirstScrollContactPopup styles
        ├── planning-showcase.css
        ├── featured-plans.css
        ├── leaf-shape.css
        ├── grid-spacing.css
        ├── content-polish.css
        ├── radius-polish.css
        └── blog-legal.css
```

---

## 4. Architecture & Key Behaviors (`src/App.jsx`)

1. **Single-Page Smooth-Scroll Navigation:**
   - There is no `react-router-dom`. All main sections (`home`, `about`, `services`, `projects`, `insights`, `experience`, `contact`) are rendered inside `<main className="page-enter">` with `id="<section>"` and `data-page-section`.
   - Clicking a nav item calls `go(name)`, which updates `page` state, closes the mobile menu (`setMenu(false)`), and smoothly scrolls to `document.getElementById(name)`.
   - An `IntersectionObserver` watches `[data-page-section]` elements (`rootMargin: '-35% 0px -55% 0px'`) to automatically highlight the active section in `Header`.

2. **Header Scroll State:**
   - `window.scrollY > 18` sets `isHeaderScrolled` to `true`, passed to `<Header isScrolled={isHeaderScrolled} />`.

3. **First-Scroll Contact Popup:**
   - A `scroll` listener (`{ passive: true, once: true }`) triggers `setShowContactPopup(true)` on the user's very first scroll, rendering `<FirstScrollContactPopup />`.

4. **GSAP Animations (`useLayoutEffect`):**
   - Respects `prefers-reduced-motion: reduce`.
   - Runs an intro timeline on `.topbar`, `.hero-copy > *`, `.hero-stats`, and `.scroll-cue`.
   - Uses `ScrollTrigger` (`once: true`) to animate section headings, cards, timelines, insights, and legal grids on scroll, plus a scrubbed parallax effect on `.hero` background position.

---

## 5. How to Manage / Edit Common Things

- **Update text, services, projects, blog posts, or experience:** Edit the corresponding file in `src/data/` (`services.js`, `projects.js`, `blogPosts.js`, `experience.js`).
- **Change WhatsApp number or default message:** Edit `src/data/contactDetails.js`.
- **Add/remove navigation sections:** Update `src/data/navigation.js` and add/remove the matching `<div id="..." data-page-section>` block in `src/App.jsx`.
- **Update styling/theme:** Edit the relevant modular CSS file in `src/` (e.g., `brand.css`, `theme-midnight.css`, `typography.css`, `popup.css`).
- **Update animations:** Edit the `gsap.context` block in `src/App.jsx`.
