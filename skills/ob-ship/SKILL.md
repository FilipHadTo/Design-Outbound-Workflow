---
name: ob-ship
description: Ship phase. Light review, Vercel deploy and retro, up to the final gate.
disable-model-invocation: true
---

# Ship → deploy + retro.md

Read `CLAUDE.md`, `RUN.md`, `brief.md` and `direction.md` in the run folder, follow the run's working rules, and resume after the last Ship checkpoint if there is one.

## 1. Review

One short pass:

- Replace the starter's placeholder `site/app/icon.svg` with the lead's mark.
- `npm run ship-check` in `site/` passes: noindex, the MasterBorn footer, no forms, no starter placeholders (ADR 0008).
- Read the whole rendered page once against `${CLAUDE_PLUGIN_ROOT}/rules/unslop.md`.
- Look at it at 1440px and 390px, with and without reduced motion, with the console open. Serve the static build for this (`npx serve out -l 3210` in `site/`): `next dev` shows its own indicator and restores the scroll position.

Fix what you find. Checkpoint.

## 2. Deploy

Deploying publishes the page, so ask the operator first. Check `vercel whoami`; when logged out, the operator runs `vercel login`. From `site/`, link the project as `<slug>-concept` with `vercel link --yes --project <slug>-concept`, then `vercel deploy --prod --yes`. Inside Claude Code's sandbox `vercel deploy` fails with "fetch failed" while `vercel link` works, so run the deploy with the sandbox off. Confirm on the live URL that the response carries `X-Robots-Tag: noindex` and that `/robots.txt` disallows everything. Log the URL in RUN.md. Checkpoint.

## 3. Retro

Write `retro.md` with three answers: what worked, which rule got in the way, what to change in the engine. Draw on the "Overrides and deviations" log, then ask the operator for their view and add it. When the run produced a twist worth keeping, describe it in the catalogue's entry shape under "Catalogue candidate" for the operator to approve. List engine changes as ready lines for `docs/engine-feedback.md` in the engine repo, for the operator to paste there. Checkpoint.

## 4. Gate

Summarise: the live URL and the retro's main point. Close the gate as the run's CLAUDE.md says. Ship is the last phase: the next move is the operator sending the live link to sales, not `/ob-next`. Changes after the gate, such as sales feedback, are logged as `Post-ship /` checkpoints and redeployed with the same command.
