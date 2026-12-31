# Kitchen usability and release protocol — 31 December 2026

## Research and decisions
- Nielsen Norman Group, 10 usability heuristics: https://www.nngroup.com/articles/ten-usability-heuristics/ — system status, recognition rather than recall, error prevention and user control/undo.
- Paprika Android guide: https://www.paprikaapp.com/help/v3/android/ — explicit cooking progress, cross-offs, timers, current step.
- CookBook cooking mode: https://cookbookmanager.com/features/cooking-mode — readable steps, measurements, timers, screen awake and optional spoken instructions.
- WCAG 2.2: https://www.w3.org/TR/wcag/ — keyboard access, focus, contrast and target sizes. New controls target at least 44 CSS px where practical. This is not a claim of full WCAG compliance.
- SunRice recipe https://www.sunrice.com.au/find-my-perfect-meal/rice-beans-salad and Coles medium-grain brown rice https://www.coles.com.au/product/coles-brown-rice-1kg-1075107 — absorption method, 25–30 minute starting timer; manufacturer volume ratios vary (2–2.5 water per rice volume). 450 mL for 175 g is a practical estimate, not a kitchen-validated standard.
- Coles Wellness Road white quinoa https://www.coles.com.au/product/wellness-road-australian-quinoa-white-1kg-2726379 — two volumes water, 10–15 min. 500 mL for 200 g is an estimate.
- McKenzie's https://www.mckenziesfoods.com.au/product/mckenzies-australian-red-split-lentils-1kg/ — check at 10 minutes, no soaking. 750 mL for 250 g is a practical simmer quantity; adjust only using the described doneness checks.
- NSW Food Authority https://www.foodauthority.nsw.gov.au/consumer/food-extra-care/leftovers — cold storage, shallow portions and reheating. A timer does not establish food safety.

Global cooking engine now shows measurements, navigation, adjustable text, action checks, optional browser speech, saved position, and specific pantry equipment and yield division. Original recipes remain in catalogue. New instructions are not kitchen-tested. Do not claim precise nutrition from unmeasured drained/cooked weights.

## Mandatory release preservation
Before any material website upgrade, identify the last verified frontend commit. Archive it with:
```
node scripts/archive-frontend-release.cjs YYYY-MM-DD-short-name <verified-commit-sha> "Display name" "What this version contains"
```
Review generated public asset copies and registry. Do not overwrite archives or expose secrets, backend source, research documents, original user photos or environment files. Update latest display label and release notes. Commit new archive and upgrade; ensure tests and production verification include the previous version and current version. No background automation is assumed. Archived versions are same-origin static frontends, with their own HTML/JS/CSS/images and scoped offline cache. A stable settings page switches the main entry point and links back. Shared server APIs are not rolled back. Other devices are not switched; true owner-wide production rollback requires authenticated Vercel controls. Never expose deployment credentials or a public unauthenticated rollback API.

## Verification
Run existing Node tests and Playwright smoke suite including rollback, return to latest, preserved timer deadline and local data, ingredient checkboxes, step resume and portion calculator. Verify production settings and archived paths via HTTP; test browser navigation before declaring complete. Save a private backup before destructive migrations. Avoid schema changes that remove compatibility with archived frontends. Preserve older versions; a new archive is not evidence that a release was verified.
