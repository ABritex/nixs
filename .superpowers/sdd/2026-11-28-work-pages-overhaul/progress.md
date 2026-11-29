# SDD ledger — plan: docs/superpowers/plans/2026-11-28-work-pages-overhaul.md

Pre-flight: Task 1 produces `WorkImageFrame` (cover, title, index, className/imageClassName/aspect/sizes/priority props) consumed by Tasks 2 and 3. No interface conflicts found.
Ruling: User explicitly requested "no need to git skip it do it with the current worktree" — skip git commit steps and branch/worktree isolation guard; work on current main dirty worktree and do not commit unrelated changes. — User consented; cost if wrong: changes mixed in dirty tree, no isolated rollback commits.
Task 1: complete (no commit - user requested skip git; lint: cmd /c npx eslint src/features/showcase/work-image-frame.tsx --no-error-on-unmatched-pattern ? PASS)
Task 2: complete (no commit - user requested skip git; lint: cmd /c npx eslint src/routes/work/index.tsx --no-error-on-unmatched-pattern ? PASS; manual browser smoke check not run in CLI)
Task 3: complete (no commit - user requested skip git; lint: cmd /c npx eslint " src/routes/work/.tsx\ src/features/showcase/work-image-frame.tsx --no-error-on-unmatched-pattern ? PASS; manual browser smoke check not run in CLI)
Task 4: complete (no commit - user requested skip git; lint touched files PASS; tsc --noEmit showed only pre-existing errors in src/lib/grid-drawer.ts and src/routes/__root.tsx, none in touched files; browser smoke check not run in CLI)
Final: fixed Important reduced-motion/GSAP safety - added prefers-reduced-motion guards in work index/detail and clearProps on index timelines; lint PASS.
Final: fixed Minor index hover arrow missing group; WorkImageFrame label overlay on cover images; replaced cnLink with shared cn. Lint PASS.
Final: Ruling: reviewer flagged pre-existing modified article routes in dirty worktree (src/routes/articles/dev-journey.tsx, src/routes/articles/index.tsx) - not touched by this overhaul, left as-is. Cost if wrong: unrelated article changes bundled if committed together.
