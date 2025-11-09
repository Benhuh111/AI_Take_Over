# AI Dominion — Monorepo (Frontend: Next.js + Tailwind • Backend: Spring Boot)

A playful satire website about an AI‑powered future. Meets the assignment requirements with:
- 3+ pages (Home, Projects, Plan) in a responsive Next.js app
- ≥5 interactive features with clear visual feedback
- localStorage persistence on the Plan page and Favorites
- Java backend (Spring Boot) with REST APIs (VG criteria)

## Project structure
```
AI_Take_Over/
├─ pom.xml                          # Spring Boot backend (Maven)
├─ src/main/java/...                # Backend sources
├─ src/main/resources/application.properties
└─ frontend/                        # Next.js 14 (TypeScript) app
   ├─ app/                          # App Router pages
   ├─ components/                   # UI components
   ├─ lib/                          # API client
   ├─ tailwind.config.ts, postcss.config.js, tsconfig.json, next.config.mjs
   └─ package.json
```

## How to run locally
1) Start the backend (port 8080):
```
# from project root
mvn spring-boot:run
```
The backend exposes:
- GET http://localhost:8080/api/projects
- GET/POST http://localhost:8080/api/feedback
- Health: GET http://localhost:8080/actuator/health (requires spring-boot-starter-actuator)
- API docs (Swagger UI): http://localhost:8080/swagger-ui.html (requires springdoc dependency)

2) Start the frontend (port 3000):
```
# in another terminal
cd frontend
npm install
npm run dev
```
Visit http://localhost:3000

If your backend runs on a different port/host, set `NEXT_PUBLIC_API_BASE` in a `.env.local` in `frontend/`:
```
NEXT_PUBLIC_API_BASE=http://localhost:8081
```

## Pages (meets “Structure” requirements)
- Home: Presentation, theme toggle, interactive Timeline component
- Projects: Gallery with ≥5 seeded projects from backend
- Plan: Form where users enter details; data persisted in localStorage; can POST feedback to backend

## Interactivity (≥5 features)
- Theme toggle with persistence in `localStorage`
- Projects: Search, category filter, and sort (impact/year/title) with live result count and empty state
- Projects: “Favorite” per card, persisted in `localStorage` with visual state
- Home: Timeline component with Play/Pause/Reset and progress indicator
- Plan: Form validation gating buttons, Save locally, Send to backend, Clear; toast confirmation messages; last‑saved timestamp

## Accessibility & feedback
- Buttons show disabled states; focus styles via Tailwind classes
- `aria-live` toast for announcements
- Visual feedback (toasts, badges, progress bar, counts, empty states)

## Design & layout
- Mobile‑first with Tailwind and responsive grids
- Custom color palette under `dominion` namespace

## Code & architecture
- Next.js 14 App Router + TypeScript
- Component‑based UI; state via React hooks; data passed via props
- Backend uses Spring Boot 3 (Java 21), in‑memory storage for `Feedback`, seeded `Project` list
- CORS allows http://localhost:3000 during development

## What to hand in
- This repository (frontend + backend)
- Reflection PDF (export `docs/reflection.md` to PDF)
- Design notes (see `docs/design-notes.md`) documenting choices and trade‑offs

## Troubleshooting
- If Projects page says backend not reachable, ensure `mvn spring-boot:run` is active on port 8080
- If images don’t show, ensure internet access to `picsum.photos` (configured in `next.config.mjs`)
- Node 18+ recommended
