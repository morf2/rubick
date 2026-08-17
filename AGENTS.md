# Two-NGO website: engineering and skill rules

These instructions apply to the whole repository. Build a contemporary cultural, social, and youth-oriented platform, not a generic SaaS product.

## Project memory protocol

Before any task that can change the repository:

1. Read `PROJECT_CONTEXT.md` completely.
2. Read `PRODUCT.md` completely.
3. Read `PROJECT_STATUS.md` completely.
4. Read `docs/BUILD_PLAN.md` and locate the first unchecked step marked `◀ НАЧИНАЕМ ЗДЕСЬ`.
5. Read the task-relevant sections of `docs/REQUIREMENTS.md`, `docs/DECISIONS.md`, and `docs/project-blueprint.md`.
6. For quiz work read `docs/QUIZ.md`; for visual work involving the old site read `docs/LEGACY_SITE_AUDIT.md`.
7. Treat `Accepted`, `Proposed`, and `Open` as different states. Do not implement a `Proposed` decision as if the user approved it.

Do not skip milestones or move the start marker without user approval. A new user request may add work, but it does not silently approve unresolved product, CMS, data, brand, or legal decisions.

## Feature design order

Design every feature in this order before implementation:

1. User/organization value, rules, constraints, and success criteria.
2. UX, content, mobile behavior, accessibility, and Loading/Empty/Error/Success states.
3. Data model, Zod contracts, CMS/API boundaries, privacy, and storage.
4. Code, tests, performance, and security verification.

Do not begin from code, UI decoration, a database table, or a library choice when the preceding decisions are unresolved.

## Skill routing

- Use `$taste` first for art direction, visual direction, layout, composition, hierarchy, and deciding what to omit.
- Use `$impeccable` after direction is set for typography, spacing, responsive behavior, accessibility, UX, component states, and final polish.
- Use `$motion-design` only when motion communicates feedback, hierarchy, navigation, progress, or play. Ambient layers are optional, never a default.
- Use `$vercel-react-best-practices` for Next.js/React architecture, Server/Client Component boundaries, rendering, hooks, routing, and performance.
- Use `$vercel-composition-patterns` for reusable component APIs and state ownership.
- Use `$playwright` for browser smoke tests, critical user flows, responsive checks, and visual verification.
- Use `$security-best-practices` for explicit security reviews and secure-by-default work involving forms, files, route handlers, CMS webhooks, cookies, headers, or personal data.

Do not apply design skills to backend or business logic. Do not let a skill introduce a dependency, content claim, animation system, CMS, or architectural layer that the task does not require.

## Conflict precedence

1. Current user requirements and approved project decisions.
2. Accessibility, security, data integrity, and reduced-motion requirements.
3. This file.
4. Task-specific skills.
5. General aesthetic suggestions.

When skills disagree, use `$taste` to choose the visual spine, `$impeccable` to make that direction usable, and `$motion-design` only inside the resulting interaction model. Reject perpetual animation, mandatory ambient motion, automatic glassmorphism, default card grids, glow, oversized rounding, and decorative effects that do not serve content.

## Frontend architecture

- Prefer one Next.js App Router application with route groups and shared infrastructure, not separate applications for each NGO.
- Model both organizations as first-class content entities. Do not encode an organization through duplicated page trees or scattered conditionals.
- Default to Server Components. Add `"use client"` only at the smallest interactive leaf for filters, forms, quizzes, quests, media viewers, and motion.
- Separate content queries, domain logic, view models, and rendering. UI components must not know CMS SDK response shapes.
- Keep reusable primitives independent of organization branding. Apply brand tokens through typed variants or CSS custom properties.
- Put URL-relevant filters, pagination, and active categories in search params.
- Isolate game and quiz engines from editorial rendering. Persist only the minimum state needed for progress or submissions.
- Keep editorial CMS content separate from quiz participants, team sessions, answers, scoring, sanctions, and certificates. The latter require a protected transactional store and server-side authorization.
- Before any admin/auth work, read `docs/AUTH.md`. Do not add public sign-up, hardcoded credentials, a second account system, or a production session until the CMS/session owner and shared rate-limit storage are decided.

## TypeScript and validation

- Enable strict TypeScript. Do not use `any`; use `unknown` at untrusted boundaries and narrow it.
- Infer types from Zod schemas for forms, route inputs, CMS payloads, and imported content. Avoid duplicate interfaces.
- Use discriminated unions for content types, project status, interactive activity types, and form result states.
- Use ISO date strings at external boundaries and parse at the application edge.
- Keep server-only modules out of client bundles. Never expose CMS write tokens or private environment variables.
- Validate file metadata, external URLs, slugs, filter values, and form payloads at runtime.
- Treat quiz timing as server-authoritative and final answer submission as idempotent and immutable after acceptance; any administrative correction needs a reason and audit trail.

## Accessibility and motion

- Target WCAG 2.2 AA for keyboard access, focus visibility, headings, landmarks, contrast, errors, and touch targets.
- Prefer semantic controls to ARIA. Provide text alternatives and visible labels.
- Preserve functionality with slow JavaScript, failed media, zoom, long Russian text, and narrow screens.
- Treat `prefers-reduced-motion: reduce` as a complete alternate mode: remove spatial movement, parallax, autoplay, and loops while keeping state changes understandable.
- Never communicate quiz correctness, progress, errors, or navigation only through color or motion.

## Testing and review gates

- Unit-test domain rules, filters, scoring, branching quests, content mappers, and Zod schemas.
- Component-test forms, filters, focus, empty/error/loading states, and keyboard interaction.
- End-to-end test both organization journeys, project and library filters, file viewing/downloading, contact/application forms, and at least one full quiz or quest.
- Test critical routes responsively and with reduced motion. Include automated accessibility checks and a manual keyboard pass.
- Review server actions and route handlers for authorization, CSRF assumptions, rate limiting, validation, logging, and data minimization.
- Before release require lint, typecheck, unit/component tests, production build, end-to-end smoke tests, accessibility review, and security review.

## Completion and project journal

A repository-changing task is not complete until the relevant memory files are updated:

- `docs/BUILD_PLAN.md` when a step starts, completes, or changes;
- `PROJECT_STATUS.md` with the current milestone, completed work, blockers, and exact next step;
- `docs/CHANGELOG.md` under `Unreleased` for additions, changes, and removals;
- `docs/DECISIONS.md` when a decision is proposed, accepted, rejected, or superseded;
- `docs/REQUIREMENTS.md` when the specification or acceptance criteria change.

Keep canonical facts in one file and link to them elsewhere. Do not duplicate long context blocks across documents because they will drift.

## Visual constraints

- Build from documentary photography, local culture, people, place, participation, and tactile editorial rhythm.
- Avoid infinite gradient cards, decorative glass panels, repeated rounded cards, excessive glow, fake dashboards, and template SaaS sections.
- Use cards only for genuinely self-contained objects. Prefer editorial lists, timelines, indexes, split layouts, and spatial grouping elsewhere.
- Give the two NGOs distinct identities inside one shared design system and one accessibility standard.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
