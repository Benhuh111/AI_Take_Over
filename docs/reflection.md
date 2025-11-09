# Reflection — AI Dominion

Author: Benny Huang
Date: 2025-11-02

## Security: Three common web vulnerabilities and how to prevent them

1) Cross‑Site Scripting (XSS)
- What: Injection of malicious scripts that run in users’ browsers, often via unsanitized user input rendered as HTML.
- Prevention:
  - Escape and sanitize all user‑provided content before rendering.
  - In React/Next.js, avoid `dangerouslySetInnerHTML`; React safely escapes content by default.
  - Enable Content Security Policy (CSP) headers to restrict script sources.

2) Cross‑Site Request Forgery (CSRF)
- What: An attacker tricks a logged‑in user’s browser into making unwanted state‑changing requests.
- Prevention:
  - Use CSRF tokens for state‑changing operations; Spring Security provides CSRF protection by default when enabled.
  - Use same‑site cookies for session cookies (SameSite=Lax/Strict) when applicable.
  - For APIs consumed by SPAs using bearer tokens, prefer stateless JWT over cookies.

3) Injection (SQL/Command/LDAP)
- What: Unsanitized input is interpreted as commands or queries.
- Prevention:
  - Use parameterized queries or ORM that binds variables safely.
  - Validate and constrain input on both client and server (Spring Validation annotations used in `Feedback`).
  - Keep dependencies up to date and run static analysis (e.g., OWASP Dependency‑Check) to reduce known vulnerabilities.

## Further development / Backend
- The site already communicates with a Java backend (Spring Boot) via a REST API.
- Next steps:
  - Persist data using a database (e.g., PostgreSQL) and Spring Data JPA for `Project` and `Feedback` entities.
  - Add authentication (e.g., Spring Security + JWT) if administrators will manage projects.
  - Add rate limiting and input throttling (e.g., Bucket4j) on `/api/feedback` to avoid abuse.
  - Use proper DTOs and validation groups; return problem+json error structures.

## Advanced reflection (VG): Project challenges and choices

1) Monorepo structure (Next.js + Spring Boot)
- Challenge: Keeping frontend and backend development smooth with separate runtimes and ports.
- Solution: CORS configuration for `http://localhost:3000`, clear `README` run steps, and `NEXT_PUBLIC_API_BASE` env override.
- Rationale: Keeps responsibilities separate while allowing a single repository for submission and versioning.

2) Meeting the interactivity requirement cleanly
- Challenge: Deliver at least five interactive features with meaningful feedback, not just gimmicks.
- Solution: Implemented theme toggle (persisted), gallery search/filter/sort with live counts and empty states, favorites persisted, a timeline with play/pause/reset, and a plan form with validation, toasts, and timestamps.
- Rationale: These features demonstrate state management, props/data flow, and accessibility-friendly feedback.

3) Backend without database (timeboxed scope)
- Challenge: Provide a real REST API without setting up a DB for the assignment timeframe.
- Solution: Used in‑memory lists for seeded `Project` data and `Feedback` storage, with validation to emulate realistic API contracts.
- Rationale: Satisfies VG requirement (frontend ↔ backend communication) while keeping setup simple for local runs.

## What I learned
- Reinforced component-driven design and state management in React with Next.js App Router.
- Practical CORS and validation concerns when coupling a SPA to a Spring Boot API.
- Designing UI feedback patterns (toasts, progress bars, disabled states, live regions) improves usability and grading clarity.
