# Matinunura — UI Components (Vue 3 + Vite)

A small collection of Vue 3 single-file components and views used to build the Matinunura school website. The project is scaffolded with Vite, Tailwind utilities, Pinia for state, and Vue Router for navigation.

This README documents project structure, development commands, key components, styling conventions, and tips for working on the Admissions flow (tabs, transitions and hash-based navigation).

## Quick Start

Prerequisites:

- Node.js (see `engines` in `package.json`, Node 20+ recommended)

Install dependencies:

```sh
npm install
```

Run development server:

```sh
npm run dev
```

Build for production:

```sh
npm run build
```

Preview production build locally:

```sh
npm run preview
```

Unit tests (Vitest):

```sh
npm run test:unit
```

Lint / format helpers:

```sh
npm run lint
npm run format
```

## Project Structure (important files)

- `index.html` — Vite entry.
- `src/main.ts` — app bootstrap, Pinia and router registration.
- `src/App.vue` — top-level layout (fixed `NavBar`, `RouterView`, `FooterSection`).
- `src/assets/main.css` — global CSS variables and utility animations (complements Tailwind).
- `src/router/index.ts` — route definitions and an auth guard using `jwt-decode`.
- `src/stores/` — Pinia stores (small `counter` example included).
- `src/components/` — main UI components:
  - `NavBar.vue` — fixed top navigation and mobile menu.
  - `HeroSection.vue` — home hero section.
  - `QuickInfoSection.vue` — quick information cards.
  - `ProgramsOverviewSection.vue` — program overview cards.
  - `AdmissionHero.vue` — admissions tab/navigation (navigation-only; emits tab updates).
  - `AdmissionContent.vue` — admissions content panels (apply, process, tuition, faq) and transition behavior.
  - `FloatingButton.vue` — floating login/register action with dropdown.
  - `FooterSection.vue` — footer content and links.

Files of interest:

- `package.json` — dev and build scripts (Vite, vite-plugin-vue, Vitest, linters).

## Admissions flow (how tabs work)

The Admissions page is implemented with two cooperating components:

- `AdmissionHero.vue` (navigation):
  - Renders tab buttons that link to hashes (`#apply`, `#process`, `#tuition`, `#faq`).
  - Accepts a prop `activeTab` and emits `update:active-tab` when a tab is selected.
  - Keeps in sync with the browser hash via `hashchange` events.

- `AdmissionContent.vue` (content):
  - Receives `activeTab` and renders the corresponding section using a keyed wrapper inside a `<transition name="fade-slide" mode="out-in">` to animate page content.
  - After the transition finishes it calls a `scrollToActiveTabSection()` helper which uses `nextTick()` and `Element.scrollIntoView({ behavior: 'smooth', block: 'start' })` to bring the section heading to the top of the viewport.
  - Sections set `id` values and use `scroll-mt-*` utilities (e.g. `scroll-mt-24`, `scroll-mt-28`) to provide extra margin for the fixed navbar.

Tips:

- If headings are hidden behind the navbar after scrolling, increase the section `scroll-mt-` class or set a CSS `scroll-margin-top` using a consistent `--nav-height` variable and reference it on the section headings.
- To adjust transition speed or easing, edit the `.fade-slide-*` rules in `AdmissionContent.vue`.

## Styling and Tailwind

- Tailwind powers the utility classes; `src/assets/main.css` contains project CSS variables (`--color-primary`, `--color-accent`, etc.) and custom animations used across components.
- The code uses small utility classes like `scroll-mt-24` to avoid fixed-nav overlap — maintain consistency when adding new anchor targets.

## Router & Auth

- `src/router/index.ts` adds a `beforeEach` guard that checks `localStorage.token` and decodes it with `jwt-decode`.
- Routes may define `meta.requiresAuth` and `meta.role` (e.g. `teacher` or `student`) — the guard redirects unauthorized users to `/authportal`.

## Important developer notes and known issues

- Transition root requirement: Vue `<transition>` expects exactly one child element. `AdmissionContent.vue` uses a keyed wrapper (`<div :key="activeTab">...`) to meet this requirement. If you refactor, keep the single-root rule or switch to `<TransitionGroup>` for multiple children.
- Navbar height and mobile layout: `NavBar.vue` currently uses `py-1 sm:py-2 md:py-2.5`. Reduce vertical padding here to decrease navigation height. Mobile menus render as absolute dropdowns — keep the top offset consistent with `scroll-mt-*` values.
- Smooth scrolling and heading alignment: if you need precise control (e.g. ensure heading lands exactly under navbar), replace `scrollIntoView` with a programmatic scroll that subtracts `navHeight`.

## How to add a new Admissions tab

1. Add a new entry to `tabs` in `AdmissionHero.vue` with a unique `key` (the hash) and `label`.
2. Add a corresponding section in `AdmissionContent.vue` with `id` equal to the key and render its content inside the keyed transition wrapper.
3. Ensure the new section uses `scroll-mt-*` or `scroll-margin-top` so the heading is visible below the fixed navbar.

## Contributing

Feel free to open PRs. Keep changes small and focused. Run `npm run lint` and `npm run test:unit` before submitting.

## License

This repository does not include a license file. Add one if you plan to publish or share the code.

---

If you'd like, I can now add inline source comments to the most important files (`App.vue`, `main.ts`, `router/index.ts`, `src/assets/main.css`, `NavBar.vue`, `AdmissionHero.vue`, `AdmissionContent.vue`, and a few others`) to explain behaviors that are too detailed for this README. Tell me to proceed and I'll apply those changes next.
