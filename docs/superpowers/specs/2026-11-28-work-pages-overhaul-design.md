# Work Pages UI Overhaul — Short Design

**Date:** 2026-11-28  
**Status:** Approved  
**Scope:** `/work` and `/work/$slug` only. Articles deferred.

## Intent

Make the work pages feel as intentional and bold as the landing page, while making projects visual-first. `/work` should show images, not a list.

## Goals

- Full UI overhaul for `/work` index and `/work/$slug` detail.
- Image-led work index: every project gets a prominent image/placeholder frame.
- Branded placeholders where covers/images are missing; easy to swap for real images later.
- Keep existing project data, routes, SEO, and case-study content intact.

## Non-goals

- No changes to `/articles`, `/articles/*`, or article components.
- No dark mode.
- No data model changes beyond optional UI support for placeholders/images already present.

## Approach (A — Editorial gallery, selected)

### `/work` index

- Remove the plain list treatment.
- Each project is a large editorial block/card with: image frame, project number, title, tagline, tech/period, and link to detail.
- Use `project.cover` when present. When missing, render a branded placeholder frame (paper/ink/gold treatment, subtle texture/pattern, project number/title) that looks intentional.
- Add GSAP scroll reveals and hover motion consistent with landing-page energy.

### `/work/$slug` detail

- Hero image/placeholder at top, oversized title, clear metadata.
- Case-study sections (problem, architecture, tradeoffs, outcome) presented in a stronger editorial layout.
- Include image slots/placeholders in detail content areas so real images can be added later.
- Keep next-project navigation.

## Visual System / Constraints

- Reuse existing tokens/components: `paper/ink/gold`, `Header`, `SiteFooter`, global Noise, GSAP, existing route/chrome patterns.
- No dark mode.
- Placeholders must look intentional, not broken.
- Preserve accessibility (semantic headings, links, image alt text, focus states).

## Files Likely Touched

- `src/routes/work/index.tsx`
- `src/routes/work/$slug.tsx`
- Optional small shared work UI component(s) under `src/features/showcase/` or `src/components/` for image placeholders/cards.

## Verification

- Visual/manual check: `/work` shows image-led projects, not a list; covers/placeholders render correctly; hover/reveal motion works.
- `/work/$slug` renders hero, metadata, case-study sections, placeholders, and next-project link.
- Lint/type checks for touched files pass.