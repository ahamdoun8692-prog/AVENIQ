# Project memory

## Product intent & audience

- Portfolio website for Aveniq, a digital studio.
- Production-ready, multi-page, showcasing projects and services.
- Audience: potential clients, partners, and talent evaluating the studio.

## Brand personality & voice

- Premium, precise, intentional — reflected in a restrained motion philosophy.
- Clean and fast over decorative; every effect must justify its presence.

## Visual design & UX direction

- **Aesthetic:** visionOS-inspired design style (likely glassmorphism-adjacent, depth, translucency).
- **Languages:** trilingual with full Arabic RTL support (two other languages inferred but not yet confirmed).
- **Navigation:** native mobile app-style navigation patterns.
- **Routing:** dynamic routes for projects and services.
- **Motion policy (strict):**
  - No generic animations: no fade-in/slide-up on sections, no hover lift/scale on cards, no floating/pulsing, no shimmer/glow, no gradient motion, no auto-rotating blobs.
  - Only five allowed motions: (1) one-time Aveniq logo intro on first load, (2) subtle movement on the big home-page logo, (3) simple page transitions, (4) client reviews carousel, (5) reactions to user actions only (button press, menu open, language/theme switch).
  - Everything else stays static.
  - `prefers-reduced-motion`: all animations and transitions fully disabled.

## Decisions, constraints & rationale

- **Stack:** Vite + React, Tailwind CSS, Lucide React icons, React hooks. No extra UI/icon packages unless explicitly requested.
- **Imports:** use `@/` path alias (maps to `src/`), not deep relative paths.
- **Quality gates:** build, type checks, and lint all expected to pass after changes.
- Animation cleanup already applied: removed hero copy reveals, marquee, card hover scaling, button hover lift, glow effects, service-row hover motion, and decorative eyebrow-dot halo.

## Open questions & assumptions

- The two non-Arabic languages are not yet confirmed (assumed English + one European language).
- Exact visionOS visual tokens (colors, typography, spacing scale) not yet captured — to be inferred from code as design evolves.
- Page transition implementation method not yet documented (keyed route wrapper inferred).