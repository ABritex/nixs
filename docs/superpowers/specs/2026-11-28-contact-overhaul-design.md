# Contact Overhaul — Short Design

**Date:** 2026-11-28  
**Status:** Approved (user: "proceed", scope option 2)  
**Scope:** `/contact-me` and landing `#contact` section. Shared contact experience.

## Intent

Unify contact into one editorial `paper/ink/gold` experience with a real Nodemailer form, replacing the terminal-themed `/contact-me` and the landing mailto brief.

## Decisions

- **Scope:** Both `/contact-me` and landing `#contact`; same visual language and real form.
- **Style:** Editorial `paper/ink/gold`, consistent with work overhaul. No dark mode. Drop terminal chrome/copy ($ prompts, terminal log styling as primary identity) in favor of clear editorial UI; keep clear form status/cooldown feedback.
- **Form:** Reuse Nodemailer server function (`sendContactEmail`) with fields name, email, subject, message. Keep cooldown, validation, success/error feedback.
- **Social updates:** YouTube → `https://www.youtube.com/@nyxi4m`; add LinkedIn `https://www.linkedin.com/in/nixs/`. Update SOCIALS/contact constants and relevant SEO/llms references.

## Non-goals

- No new backend/email provider changes.
- No article changes.
- No dark mode.

## Files Likely Touched

- `src/routes/contact-me.tsx`
- `src/features/contact/*` (refactor/rebuild shared editorial contact UI)
- `src/features/landing-page/sections/contact-section.tsx`
- `src/constants/socials.ts`, `src/features/contact/constants.tsx`
- `src/routes/__root.tsx`, `src/routes/llms[.]txt.ts` (social/SEO refs as needed)
- Shared layout/chrome only if needed for nav link consistency

## Verification

- `/contact-me` renders editorial contact page with working form.
- Landing `#contact` uses same real form/visual system.
- Social links updated (YouTube nyxi4m, LinkedIn nixs).
- Lint passes for touched files; manual form submission check.