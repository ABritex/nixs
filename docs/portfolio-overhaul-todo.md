# Portfolio Overhaul Todo

## Decisions locked
- [x] Direction: Swiss/International, “show, don’t tell”, simplify for freelance/client work (recruiter OK).
- [x] Articles/routes added earlier: **Option A** — keep live but out of new nav. Do not delete SEO routes (`/sitemap.xml`, `/robots.txt`, `/llms.txt`) without confirmation.
- [x] No commit/push unless Nicholas explicitly asks.
- [x] Visual reference: `reference/portfolio-mockup.html`.
- [x] Work in phases. After each phase: run typecheck/build, summarize changes, stop for confirmation. (User later asked to proceed through all phases.)

## Open items (need before relevant phase)
- [ ] Confirm 3rd featured project (brief/mockup implies Sawa; confirm).
- [ ] Confirm whether all 27 projects go into Index or a curated subset.
- [ ] Provide/confirm cover image for The Empire, or keep index-only.
- [ ] Confirm work-experience entry stays as a single line in About.
- [ ] Confirm articles launch now or later (currently kept live, out of nav).
- [ ] Provide real screenshots / 5–10s screen recordings for Mindful Companion, Minstrel, Sawa.
- [ ] Confirm any existing routes/files before deletion.

## Phase 0 — Audit (no code changes)
- [x] Read repo structure: router setup, styling approach, existing routes/assets, page composition.
- [x] Identify conflicts with brief (Tailwind v4/shadcn/framer-motion/next-themes/SEO routes/articles).
- [x] Report findings + proposed file/route impact. Stop for confirmation.

## Phase 1 — Foundation
- [x] Add deps needed for foundation only if required (check brief section 3; do not add extras).
- [x] Design tokens as CSS vars (`--bg`, `--ink`, `--mute`, `--soft`, `--acc`) light/dark.
- [x] Self-host Inter Tight (Fontsource) per brief.
- [x] 12-column grid utility, spacing/type scale, rule-based layout primitives.
- [x] Theme toggle (`prefers-color-scheme` default, `data-theme` manual).
- [x] Top bar, footer, 404.
- [x] Keep SEO basics intact where appropriate.
- [x] Run typecheck/build, summarize, stop.

## Phase 2 — Static home
- [x] Build home sections from mockup/brief: masthead, cover story, work track (stacked vertically for now), index, graphic design, about, contact.
- [x] Use typed content in `src/content/projects.ts`.
- [x] Reuse existing `public/` assets; add visible TODOs for missing assets/copy.
- [x] Match mockup at desktop/mobile; no terminal theming.
- [x] Run typecheck/build, summarize, stop.

## Phase 3 — Smooth scroll and basics
- [x] Install/configure `lenis` + GSAP ticker integration (SSR-safe).
- [x] Masthead reveal, clip-path reveals (headings/images, once), index hover/peek.
- [x] Anchor links use `lenis.scrollTo()` when active.
- [x] Respect `prefers-reduced-motion`.
- [x] Run typecheck/build, summarize, stop.

## Phase 4 — Horizontal slide
- [x] Pinned Work track horizontal slide on desktop + motion allowed.
- [x] Progress rule + counter (1 / 3).
- [x] Mobile/reduced motion: stacked vertical panels.
- [x] Refresh/revert ScrollTriggers correctly on resize/font load/unmount.
- [x] Run typecheck/build, summarize, stop.

## Phase 5 — Case study and transition
- [x] `/work/$slug` template; Mindful Companion content, then Minstrel.
- [x] Horizontal page transition (route-aware, back/forward best-effort, reduced-motion fallback).
- [x] Reset scroll, refresh ScrollTrigger, block clicks during transition.
- [x] No leaked triggers/console errors (verified by build; manual runtime check recommended).
- [x] Run typecheck/build, summarize, stop.

## Phase 6 — Polish
- [x] Accessibility/perf pass (focus, landmarks, alt, lazy images, reduced motion, semantic structure).
- [x] Mobile/responsive pass via CSS breakpoints.
- [x] Copy check against mockup; visible TODOs kept for missing assets/content.
- [x] Sitemap updated for new work routes; legacy routes kept live.
- [x] Run typecheck/build, summarize, stop.

## Phase 7 — Optional shader
- [x] OGL cover-image displacement/ripple (lazy-loaded, DPR cap 2, fine-pointer only, reduced-motion/WebGL fallback, offscreen/tab pause).
- [x] Run typecheck/build, summarize, stop.

## Notes
- Do not invent content; use mockup copy and add visible TODOs where missing.
- Do not add deps beyond brief section 3 without asking.
- Check current TanStack Start/Router/GSAP/Lenis docs before integration code.
- Keep SEO/GEO foundations (sitemap/robots/llms/metadata/schema) unless they conflict with the new structure; update as routes change.
- Pre-existing unrelated working-tree changes were left untouched: `src/lib/grid-drawer.ts`, `src/lib/gsap.ts`, `src/lib/seo.ts`, `src/lib/utils.ts`, `bun.lock`, `Nicholas Abeleda_ portfolio mockup.html`.
- Pre-existing TS errors remain in untouched files: `src/lib/grid-drawer.ts`, `src/routes/articles/index.tsx`.
