# Design Notes — AI Dominion

These notes document key decisions and trade‑offs I made while building and polishing the project to meet the assignment criteria.

## Frontend (Next.js 14 + Tailwind)
- Dark mode strategy: Tailwind `darkMode: 'class'` with a pre‑paint script in `app/layout.tsx` to avoid theme flash and honor `prefers-color-scheme`. Toggle persisted in `localStorage` (`components/ThemeToggle.tsx`).
- Favorites persistence: Centralized via context provider `components/FavoritesProvider.tsx` to avoid per-card `localStorage` races and ensure consistent UI across the app.
- Accessibility: Added focus rings on buttons/links, skip link to `#main`, polite live regions for loading and toasts, and inline validation messages on the Plan form. Skeleton loaders replace spinners on Projects for better perceived performance.
- Light/Dark visual consistency: Header/Footer now have light and dark backgrounds; NavBar active state uses `bg-black/10` (light) vs `dark:bg-white/10` (dark) to remain visible in both themes.
- Localization: Navigation and small hero paragraph include Swedish to align with the assignment context (Tema: Framtiden).

## Backend (Spring Boot 3)
- API Design: Minimal REST endpoints for `/api/projects` (seeded) and `/api/feedback` (in‑memory, validated). CORS restricted to `http://localhost:3000` during development.
- Discoverability and Ops: Added Springdoc OpenAPI UI for interactive API docs and Spring Boot Actuator for health checks. Documented in README.
- Scope: Chose in‑memory storage to keep setup simple for grading while proving frontend↔backend integration (VG requirement). Suggested future step is DB via Spring Data JPA.

## UX & Feedback Patterns
- Clear, immediate feedback on actions: toasts, disabled buttons until valid, counters, progress, and skeletons during loading.
- Mobile first: responsive grids with Tailwind; tested key breakpoints.

## Alternatives Considered
- Using CSS `prefers-color-scheme` only (no toggle). Rejected: assignment benefits from a user‑controlled interactive feature with persistence.
- Per-card `useState` for favorites. Rejected after race conditions appeared; replaced with context provider pattern.
- Removing `src/main/java/org/example/Main.java`. Kept but annotated to avoid VCS churn and document difference from Spring Boot main entrypoint.

## Known trade‑offs / Future work
- In‑memory feedback storage resets on restart; next iteration would add persistence (H2/Postgres) and tests.
- Add Playwright e2e smoke tests for theme, favorites, and form submit.
- Improve CORS for deployed environments and document production settings.
