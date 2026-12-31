# HealthiestFood contributor instructions

- Before changing a verified website release, archive it as a selectable, immutable same-origin frontend using `scripts/archive-frontend-release.cjs` and update the release registry. Follow `docs/KITCHEN_UX_AND_RELEASE_PROTOCOL_2026-12-31.md`. Never overwrite an archive. Maintain settings escape routes, scoped offline caches and data compatibility.
- Use the existing guided cooking engine. Specify metric quantities, equipment, heat setting, active cooking time, a doneness check, and practical corrective action for every new recipe stage where applicable. Times are guides; do not invent universal standards or claim safety from a timer.
- Preserve existing recipes, timers, pantry, planner and backup data. Run unit and browser tests and verify live production, including rollback and return to latest, before claiming completion.
- Do not publish secrets or private data or incur new costs. True global deployment rollback requires authenticated owner controls.
