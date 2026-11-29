# Work Pages UI Overhaul Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Overhaul `/work` and `/work/$slug` into image-led editorial pages with branded placeholders, while keeping existing data, routes, and SEO intact.

**Architecture:** Add a small shared work image-frame component in `src/features/showcase/` for real covers and branded placeholders. Rebuild the work index as a visual editorial gallery (no list rows) and rebuild the work detail as an editorial case study with hero/slot image placeholders. Reuse existing site tokens (`paper/ink/gold`), `Header`/`SiteFooter`, GSAP, and route/SEO patterns.

**Tech Stack:** React 19, TanStack Router routes, Tailwind v4/CSS tokens, GSAP + ScrollTrigger (`#/lib/gsap`), TypeScript, ESLint.

**Spec:** `docs/superpowers/specs/2026-11-28-work-pages-overhaul-design.md`

## Global Constraints

- Scope is only `/work` and `/work/$slug`; do not change `/articles` or article detail.
- No dark mode.
- Keep existing project data shape in `src/features/showcase/work-data.ts`, routes, loaders, and SEO working.
- Use existing site tokens/components: `paper/ink/gold`, `Header`, `SiteFooter`, global Noise already mounted in root.
- Placeholders must look intentional (branded frame), not broken-image UI.
- Preserve accessibility: semantic headings/links, image alt text, visible focus, keyboard navigation.

## Review Focus

- **Missing cover image:** a project with `cover: null` must render a branded placeholder frame (not empty space, not broken image icon) in both index and detail.
- **Index is not a list:** `/work` must not regress to plain border-row list styling; projects should be image-led editorial blocks with visible image frames.
- **Mobile layout:** image frames, oversized type, and metadata must not overflow horizontally at small widths.
- **Reduced motion / GSAP safety:** animations should not break layout or hide content if motion is reduced or ScrollTrigger fails to initialize; content remains visible.
- **Route/data integrity:** `/work/$slug` still resolves via loader/notFound, SEO/head scripts still render, and next-project navigation still works.

---

## File Structure

| File | Responsibility |
|------|----------------|
| `src/features/showcase/work-image-frame.tsx` | Shared image frame: renders `cover` image when present, otherwise branded placeholder with project number/title; handles aspect/overlay styling. |
| `src/routes/work/index.tsx` | Work index route/head/SEO; image-led editorial gallery of all `WORK_PROJECTS`; GSAP reveals/hover. |
| `src/routes/work/$slug.tsx` | Work detail route/loader/head/SEO; hero image frame, metadata, case-study sections, detail image placeholder slots, next-project nav. |

Existing files read for context only: `src/features/showcase/work-data.ts`, `src/components/layout/site-chrome.tsx`, `src/lib/gsap.ts`, `src/lib/seo.ts`.

---

### Task 1: Shared work image frame / placeholder

**Files:**
- Create: `src/features/showcase/work-image-frame.tsx`
- Read: `src/features/showcase/work-data.ts`

**Interfaces:**
- Produces: `WorkImageFrame` component used by Tasks 2 and 3.
- Suggested props (exact names may vary, but keep them clear):
  ```ts
  interface WorkImageFrameProps {
    cover: string | null;
    title: string;
    index: number; // 1-based display index
    className?: string;
    imageClassName?: string;
    aspect?: string; // e.g. "aspect-[4/5]" or "aspect-[16/10]"
    sizes?: string;
    priority?: boolean;
  }
  ```
- Behavior: if `cover` exists, render `<img>` with `alt={title}`, `loading`/`decoding` sensible defaults, and object-cover styling. If no cover, render branded placeholder with project number (`01`), title, and subtle paper/ink/gold decorative treatment; no broken image.

- [ ] **Step 1: Create `WorkImageFrame` with cover + placeholder states**

Implement a focused component. Placeholder should be visually intentional: bordered frame, background using site tokens (e.g. `bg-ink/5`/`bg-paper`/ink text), subtle grid/noise-compatible styling, large faint index, and title label. Do not depend on external placeholder services.

- [ ] **Step 2: Verify lint for the new file**

Run: `cmd /c npx eslint src/features/showcase/work-image-frame.tsx --no-error-on-unmatched-pattern`  
Working dir: `C:\Users\Nicholas\Programming\web-dev\nixs`  
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add src/features/showcase/work-image-frame.tsx
git commit -m "feat(work): add branded work image frame placeholder"
```

---

### Task 2: Overhaul `/work` index to image-led editorial gallery

**Files:**
- Modify: `src/routes/work/index.tsx`
- Use: `src/features/showcase/work-image-frame.tsx`
- Read: `src/features/showcase/work-data.ts`

**Interfaces:**
- Consumes: `WORK_PROJECTS`, `WorkImageFrame`.
- Produces: `/work` route rendering image-led project blocks, no plain list rows.

- [ ] **Step 1: Replace list layout with image-led editorial blocks**

Remove the current border-row list map. Render each project as a large visual block/card with:
- `WorkImageFrame` (cover or placeholder), prominent size.
- Project number, title, tagline.
- Tech/period metadata.
- Link wrapping the block/card to `/work/$slug`.
- Keep SEO/head/scripts as before.

Layout should be editorial and responsive (e.g. alternating image/text grid, or stacked image-led cards). It must not look like the old plain list.

- [ ] **Step 2: Add GSAP reveal/hover motion**

Use `#/lib/gsap` patterns already used in landing sections. Add restrained scroll reveal for project blocks/images/titles. Keep hover interaction on image/title/arrow. Ensure animations don’t hide content permanently (set initial states in GSAP context only where safe).

- [ ] **Step 3: Verify lint**

Run: `cmd /c npx eslint src/routes/work/index.tsx src/features/showcase/work-image-frame.tsx --no-error-on-unmatched-pattern`  
Expected: no errors.

- [ ] **Step 4: Manual smoke check**

Run dev server if not running, then check `/work`:
- No list-row layout.
- Every project shows an image or branded placeholder.
- Links go to correct slug.
- No horizontal overflow at mobile width.

- [ ] **Step 5: Commit**

```bash
git add src/routes/work/index.tsx src/features/showcase/work-image-frame.tsx
git commit -m "feat(work): redesign work index as image-led gallery"
```

---

### Task 3: Overhaul `/work/$slug` detail to editorial case study

**Files:**
- Modify: `src/routes/work/$slug.tsx`
- Use: `src/features/showcase/work-image-frame.tsx`
- Read: `src/features/showcase/work-data.ts`

**Interfaces:**
- Consumes: route loader project, `WORK_PROJECTS`, `WorkImageFrame`.
- Produces: image-led case study detail with hero/placeholder, metadata, case-study sections, image placeholder slots, next-project nav.

- [ ] **Step 1: Build hero and metadata layout**

Replace current simple header with an editorial hero: back link, project index/count, oversized title, tagline, and a prominent hero `WorkImageFrame` using `project.cover`. Keep metadata (role, period, stack, links) but style it as part of the editorial layout.

- [ ] **Step 2: Redesign case-study body with image placeholder slots**

Present problem/architecture/tradeoffs/outcome in a stronger editorial composition. Add at least one or two branded image placeholder slots in the body (using `WorkImageFrame` without cover, or a dedicated slot variant) so the detail page has image areas ready for real images later. Slots should be clearly intentional and labeled by context if useful (no lorem ipsum required).

- [ ] **Step 3: Preserve next-project navigation and SEO**

Keep loader `notFound()` behavior, head/SEO/breadcrumb scripts, and next project link. Style next-project as a strong editorial footer CTA.

- [ ] **Step 4: Add GSAP reveals**

Add restrained GSAP reveal for hero, image frames, and content sections. Avoid hiding essential text if JS/animation fails.

- [ ] **Step 5: Verify lint**

Run: `cmd /c npx eslint src/routes/work/$slug.tsx src/features/showcase/work-image-frame.tsx --no-error-on-unmatched-pattern`  
Expected: no errors.

- [ ] **Step 6: Manual smoke check**

Check `/work/mindful-companion` (has cover) and a project without cover if any (Sawa has `cover: null`):
- Hero shows cover or branded placeholder.
- Metadata, case-study sections, and next-project link render.
- Detail includes intentional image placeholder slots.
- No article routes changed.

- [ ] **Step 7: Commit**

```bash
git add src/routes/work/\$slug.tsx src/features/showcase/work-image-frame.tsx
git commit -m "feat(work): redesign work detail as editorial case study"
```

---

### Task 4: Final verification and cleanup

**Files:**
- Verify touched files only.

- [ ] **Step 1: Lint touched files**

Run:
```bash
cmd /c npx eslint src/features/showcase/work-image-frame.tsx src/routes/work/index.tsx src/routes/work/$slug.tsx --no-error-on-unmatched-pattern
```
Expected: no errors.

- [ ] **Step 2: Typecheck if practical**

Run the project’s normal typecheck command if available (check `package.json` scripts). If no dedicated script, run `cmd /c npx tsc --noEmit` only if it’s feasible in this repo; otherwise note limitation.

- [ ] **Step 3: Manual visual pass**

Check:
- `/work` - image-led, no list, placeholders look branded.
- `/work/mindful-companion` - cover hero.
- `/work/sawa-ai-virtual-assistances` - placeholder hero/slots.
- `/articles` and `/articles/dev-journey` unchanged.

- [ ] **Step 4: Commit any final tidyups**

```bash
git add src/features/showcase/work-image-frame.tsx src/routes/work/index.tsx src/routes/work/\$slug.tsx
git commit -m "chore(work): polish work page overhaul"
```

Only commit if there are actual tidyups.

## Notes for Implementer

- `WORK_PROJECTS` already includes `cover`, `tagline`, `problem`, `architecture`, `tradeoffs`, `outcome`, `tech`, `role`, `period`, links.
- `Sawa` has `cover: null`; it is a good placeholder test case.
- Keep `Header`/`SiteFooter` usage consistent with current custom-chrome pages.
- Prefer `cn`/Tailwind classes and existing token variables (`--m`, `--gap`) where appropriate.
- Don’t add new dependencies unless clearly necessary.
